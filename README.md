# Kettu Bot Avatar Packs (`@kettu-labs`)

Official Bot avatar packs for the **Kettu Marketplace** (`@kettu-labs`) — pure static Tier 1 visual asset packs (`avatars.json` + sanitized SVGs) with optional **5-state expressions** (`idle`, `working`, `needs`, `paused`, `done`).

## Packs

| Pack | Chinese Name | Mode | Characters | States | License |
| --- | --- | --- | --- | --- | --- |
| [Linecraft Crew](./packs/linecraft) | 线稿工坊 | `tinted` (adapts to all 8 Kettu palettes) | 6 (`architect`, `reviewer`, `shipper`, `sentry`, `scribe`, `spark`) | All 5 | MIT |
| [Pixel Bots](./packs/pixel-bots) | 像素小队 | `fullBleed` (16×16 crisp pixel art) | 6 (`terminal-cat`, `robo-frog`, `astro-fox`, `mecha-duck`, `ghost-shell`, `bento-bot`) | All 5 | MIT |
| [Clay Buddies](./packs/clay-buddies) | 软陶伙伴 | `fullBleed` (soft 3D clay gradients) | 6 (`mochi`, `pebble`, `ember`, `cloud`, `berry`, `orbit`) | All 5 | MIT |

## Install in Kettu

- **Marketplace**: Open **Marketplace › Discover › Appearance › Bot avatars** and click **Install**.
- **Local folder**: Open **Marketplace › Installed › Appearance** and select **Add from folder…** pointing to any folder under `packs/`.

## Validate

```bash
node scripts/validate.mjs
```

## Regenerate assets

```bash
node scripts/generate-packs.mjs && node scripts/validate.mjs
```
