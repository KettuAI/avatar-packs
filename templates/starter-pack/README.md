# Starter Pack (入门示例包)

Minimal reference template for creating a Kettu Bot avatar pack (`format: 1`).

- Copy this folder to `packs/<your-pack-id>` (or anywhere on disk).
- Update `avatars.json` with your pack `id`, `name`, `description`, `license`, and `avatars`.
- Keep all five states for every avatar (`idle`, `working`, `needs`, `paused`, `done`): a pack listed in the Kettu Marketplace needs them all, as images or drawn by a `rig`. A pack you only import yourself needs just `idle`.
- 上架 Kettu Marketplace 要求每个头像五种状态都有，用图片或由 `rig` 画出来都可以；只自己导入、不上架的包有 `idle` 就够。
- Replace `assets/*.svg` with your own sanitized `.svg`, `.webp`, or `.png` artwork.
- Run `node scripts/validate.mjs path/to/your-pack` to verify compliance.
