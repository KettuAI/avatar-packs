#!/usr/bin/env node
// Validates every Bot avatar pack under packs/ against Kettu's Tier 1 avatar-pack spec.

import { readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const PACKS_DIR = path.join(ROOT, 'packs')
const STATES = new Set(['idle', 'working', 'needs', 'paused', 'done'])
const MODES = new Set(['tinted', 'fullBleed'])
const PALETTES = new Set(['fox', 'slate', 'sage', 'indigo', 'amber', 'rose', 'cyan', 'plum'])
const PACK_ID_RE = /^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$/
const AVATAR_ID_RE = /^[a-z0-9](?:[a-z0-9_-]{0,46}[a-z0-9])?$/
const MAX_PACK_BYTES = 5 * 1024 * 1024
const MAX_PACK_FILES = 150
const MAX_IMAGE_BYTES = 128 * 1024

function walkFiles(dir, base = '') {
  const out = []
  for (const name of readdirSync(dir)) {
    const abs = path.join(dir, name)
    const rel = base ? `${base}/${name}` : name
    const st = statSync(abs)
    if (st.isDirectory()) out.push(...walkFiles(abs, rel))
    else out.push({ rel, abs, size: st.size })
  }
  return out
}

function checkSvg(text, rel) {
  const trimmed = text.trim()
  if (!/<svg[\s>]/i.test(trimmed) || !/<\/svg>\s*$/i.test(trimmed)) return `${rel}: invalid <svg> root`
  if (/<!doctype|<!entity/i.test(trimmed)) return `${rel}: DOCTYPE/ENTITY forbidden`
  if (/<\s*(?:script|foreignobject|iframe|object|embed|audio|video|animate|set)\b/i.test(trimmed)) {
    return `${rel}: forbidden active/SMIL element`
  }
  if (/\son[a-z]+\s*=/i.test(trimmed)) return `${rel}: inline event handler forbidden`
  if (/(?:javascript|vbscript)\s*:/i.test(trimmed)) return `${rel}: script URI forbidden`
  if (/url\s*\(\s*['"]?\s*(?!#)/i.test(trimmed)) return `${rel}: external url() forbidden`
  const stripped = trimmed.replace(
    /\bxmlns(?::[a-z0-9_-]+)?\s*=\s*["']https?:\/\/www\.w3\.org\/(?:2000\/svg|1999\/xlink|XML\/1998\/namespace)["']/gi,
    '',
  )
  if (/https?:\/\/|file:\/\/|ftp:\/\//i.test(stripped)) return `${rel}: external URL forbidden`
  if (/\b(?:href|xlink:href)\s*=\s*["']\s*(?!#)/i.test(stripped)) return `${rel}: external href forbidden`
  return null
}

let failures = 0
for (const slug of readdirSync(PACKS_DIR).sort()) {
  const packDir = path.join(PACKS_DIR, slug)
  if (!statSync(packDir).isDirectory()) continue
  const files = walkFiles(packDir)
  const totalBytes = files.reduce((s, f) => s + f.size, 0)
  const problems = []

  if (files.length > MAX_PACK_FILES) problems.push(`too many files: ${files.length}`)
  if (totalBytes > MAX_PACK_BYTES) problems.push(`too large: ${totalBytes} bytes`)

  const manifestFile = files.find((f) => f.rel === 'avatars.json')
  if (!manifestFile) {
    problems.push('missing avatars.json')
  } else {
    const manifest = JSON.parse(readFileSync(manifestFile.abs, 'utf8'))
    if (manifest.format !== 1) problems.push(`format must be 1, got ${manifest.format}`)
    if (!PACK_ID_RE.test(manifest.id ?? '')) problems.push(`invalid pack id: ${manifest.id}`)
    if (manifest.id !== slug) problems.push(`pack id ${manifest.id} does not match folder ${slug}`)
    if (!Array.isArray(manifest.avatars) || manifest.avatars.length < 1 || manifest.avatars.length > 24) {
      problems.push('avatars must have 1..24 entries')
    } else {
      const seen = new Set()
      for (const av of manifest.avatars) {
        if (!AVATAR_ID_RE.test(av.id ?? '') || seen.has(av.id)) {
          problems.push(`invalid/duplicate avatar id: ${av.id}`)
        }
        seen.add(av.id)
        if (!MODES.has(av.mode)) problems.push(`invalid mode for ${av.id}: ${av.mode}`)
        if (av.defaultPalette && !PALETTES.has(av.defaultPalette)) {
          problems.push(`invalid palette for ${av.id}: ${av.defaultPalette}`)
        }
        if (!av.states?.idle) problems.push(`${av.id}: missing idle state`)
        for (const [st, rel] of Object.entries(av.states ?? {})) {
          if (!STATES.has(st)) problems.push(`${av.id}: unknown state ${st}`)
          const found = files.find((f) => f.rel === rel)
          if (!found) {
            problems.push(`${av.id}.${st}: missing file ${rel}`)
          } else {
            if (found.size > MAX_IMAGE_BYTES) problems.push(`${rel}: exceeds 128 KB (${found.size})`)
            if (rel.endsWith('.svg')) {
              const err = checkSvg(readFileSync(found.abs, 'utf8'), rel)
              if (err) problems.push(err)
            }
          }
        }
      }
    }
  }

  if (problems.length > 0) {
    console.error(`FAIL ${slug}:\n  - ${problems.join('\n  - ')}`)
    failures++
  } else {
    console.log(`OK   ${slug}: ${files.length} files, ${(totalBytes / 1024).toFixed(1)} KB`)
  }
}

process.exit(failures > 0 ? 1 : 0)
