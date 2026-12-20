# Contributing Bot Avatar Packs

Thank you for contributing Bot avatar packs to the Kettu ecosystem! Before starting, please read the [Bot Avatar Pack Specification](./SPEC.md) ([简体中文](./SPEC.zh-CN.md)).

## Two Ways to Publish Your Pack

1. **Publish directly under your own handle on Kettu Marketplace** (fastest):
   - Build your pack folder locally (starting from [`templates/starter-pack`](./templates/starter-pack)).
   - Validate it with `node scripts/validate.mjs path/to/your-pack`.
   - Open Kettu › **Marketplace › Published › Publish**, pick your pack folder (or `.zip`), preview all 5 states, and publish directly under your own `@handle`.
2. **Contribute a curated pack to this repository (`KettuAI/avatar-packs`)**:
   - Fork this repository and add your pack under `packs/<your-pack-id>/`.
   - Follow the checklist below and open a pull request targeting `main`.

## Quick Start

```bash
# 1. Copy the minimal starter template
cp -R templates/starter-pack packs/my-pack

# 2. Edit packs/my-pack/avatars.json and replace assets/*.svg (or .webp / .png)
#    Tip: idle is required; adding working/needs/paused/done makes Bots expressive
#    even in stationary sidebar rows!

# 3. Validate your pack locally
node scripts/validate.mjs packs/my-pack
```

## Pull Request Checklist

- [ ] **Validation passes**: `node scripts/validate.mjs` exits `0` with no errors.
- [ ] **Bilingual metadata**: Provide clear `en` and `zh-CN` pack names, descriptions, and character names when possible.
- [ ] **5-state clarity**: If providing all 5 states (`idle`, `working`, `needs`, `paused`, `done`), verify each state is distinguishable at **36 px** (sidebar) and **56 px** (Bot profile) in both Light and Dark themes.
- [ ] **Top-left safe zone**: Keep custom state indicators in the upper-right so they do not collide with Kettu's native top-left status mark (`>= 28 px`).
- [ ] **Clean license & originality**: Artwork is original (or properly attributed) under a permissive commercial-safe license (`MIT`, `Apache-2.0`, `CC0-1.0`, or `CC-BY-4.0`). No AI vendor logos or noncommercial-only assets.
- [ ] **Preview screenshot**: Attach a contact sheet showing your characters across states on Light and Dark backgrounds in your PR description.
