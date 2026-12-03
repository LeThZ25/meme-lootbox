# Meme content requirements

Every Mythic meme must have an explicit entry in `js/mythic-profiles.js`, with its own choreography motif, color, symbol and scored sound sequence. Add the associated motif to `js/mythic-effects.js`. Do not reuse common-tier poster animations or sound presets for Mythics. Run `node scripts/validate.mjs` before publishing.

All motion must honor the visible pause control and reduced-motion preference. Avoid rapid flashing. Pity at 10 must always produce a Mythic; a downgrade cannot consume that guarantee. Show actual final rarity odds in the rates dialog.
