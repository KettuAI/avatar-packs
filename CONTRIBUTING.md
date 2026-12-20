# Contributing to Kettu Bot Avatar Packs

[简体中文](./CONTRIBUTING.zh-CN.md)

Thank you for contributing Bot avatar packs to the Kettu ecosystem! Before starting, please read the [Bot Avatar Pack Specification](./SPEC.md) ([简体中文](./SPEC.zh-CN.md)).

## How to contribute

Starting with v0.2, this repository welcomes community pull requests alongside bug reports and pack ideas. Every pull request is reviewed and approved by the maintainer (`@Amigoer`) before merge.

- **Bugs and ideas**: open an [issue](https://github.com/KettuAI/avatar-packs/issues) in any language.
- **Security problems**: report vulnerabilities privately through GitHub Security Advisories; never post them in a public issue or pull request.
- **Code of conduct**: all community spaces follow the [KettuAI Code of Conduct](https://github.com/KettuAI/.github/blob/main/CODE_OF_CONDUCT.md).

### Two ways to publish your pack

1. **Publish directly under your own handle on Kettu Marketplace** (fastest — no PR needed):
   - Build your pack folder locally (starting from [`templates/starter-pack`](./templates/starter-pack)).
   - Validate it with `node scripts/validate.mjs path/to/your-pack`.
   - Open Kettu › **Marketplace › Published › Publish**, pick your pack folder (or `.zip`), preview all 5 states, and publish directly under your own `@handle`.
2. **Contribute a curated pack or improvement to this repository (`KettuAI/avatar-packs`)**:
   - **Bug fixes, validator fixes, and documentation improvements**: welcome directly, linked to an issue when one exists.
   - **New curated packs, schema/rig changes, or new dependencies**: **open or join an issue first** (or claim an issue labeled `good first issue` / `help wanted`) and wait for maintainer confirmation before writing code.

## Quick start

```bash
# 1. Copy the minimal starter template
cp -R templates/starter-pack packs/my-pack

# 2. Edit packs/my-pack/avatars.json and replace assets/*.svg (or .webp / .png)
#    Tip: idle is required; adding working/needs/paused/done makes Bots expressive
#    across sidebar rows, Bot profiles, and cards.

# 3. Validate your pack locally
node scripts/validate.mjs packs/my-pack
```

## Pull request workflow

1. Fork this repository and branch from **`main`**.
2. Keep changes focused on one issue or one pack.
3. Run local checks before marking the PR ready for review:

   ```bash
   node scripts/validate.mjs
   ```

4. Open a pull request targeting **`main`**. Use an English Conventional Commits 1.0.0 PR title (e.g. `feat: add pastel bots avatar pack` or `fix: tighten rig validation`).
5. **Sign the CLA**: first-time contributors will receive a comment linking to the [KettuAI Contributor License Agreement (CLA)](https://github.com/KettuAI/.github/blob/main/CLA.md). Reply with the exact confirmation sentence shown in the comment to sign electronically once per repository.
6. **Maintainer review**: external fork CI runs after maintainer approval, and every pull request requires approval from `@Amigoer` plus green required checks before squash merge into `main`. Pushing new commits after approval dismisses the previous approval for re-review.

### Review requirements (mandatory for community PRs)

All community and third-party pull requests must be reviewed and approved by `@Amigoer` before merging into `main`. To make end-to-end review fast and actionable, every pull request must include:

1. **Visual / UI changes — Before & After comparison required**: attach clear **Before and After screenshots** (or a Light & Dark contact sheet showing characters across all states at **36 px** and **56 px**, or a short screen recording for declarative `rig` motion). Visual PRs without comparison cannot be reviewed.
2. **Logic or behavior changes — explain how it works**: clearly describe the root cause or goal, **how the change is implemented**, key edge cases, and **how you verified the end-to-end result**.

### Pack quality checklist

- **Validation passes**: `node scripts/validate.mjs` exits `0` with no errors.
- **Bilingual metadata**: Provide clear `en` and `zh-CN` pack names, descriptions, and character names when possible.
- **5-state clarity**: If providing all 5 states (`idle`, `working`, `needs`, `paused`, `done`), verify each state is distinguishable at **36 px** (sidebar) and **56 px** (Bot profile) in both Light and Dark themes.
- **Top-left safe zone**: Keep custom state indicators in the upper-right so they do not collide with Kettu's native top-left status mark (`>= 28 px`).

## AI-assisted contributions

Coding assistants are welcome, provided that:

- You personally read, understand, and test every line of your diff before opening a pull request.
- Unverified, noisy, or bulk-generated pull requests that ignore repository conventions will be closed.
- Keep commit messages, PR descriptions, and code comments concise, factual, and free of tool-generated attribution trailers.

## Licensing, dependencies, and trademarks

- **License & CLA**: this repository is licensed under [MIT](./LICENSE). Artwork must be original (or properly attributed) under a permissive commercial-safe license (`MIT`, `Apache-2.0`, `CC0-1.0`, or `CC-BY-4.0`) with no AI vendor logos or noncommercial-only assets. Contributors retain copyright to their work and grant the rights described in the [KettuAI CLA](https://github.com/KettuAI/.github/blob/main/CLA.md).
- **Third-party code & dependencies**: never add a third-party dependency without maintainer approval in an issue first. Only permissive commercial-compatible licenses (MIT, Apache-2.0, BSD, ISC) are accepted for new dependencies or adapted code; never copy GPL/AGPL or unlicensed code from external projects.
- **Trademarks**: the Kettu name, logo, and official brand assets belong to KettuAI. Redistributed or modified builds must not impersonate official Kettu releases.
