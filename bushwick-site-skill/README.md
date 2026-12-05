# Bushwick Tattoo rebuild kit

Everything needed to rebuild bushwicktattoovirginia.com one-to-one as a Next.js site on GitHub + Vercel, off GoHighLevel.

## Use it
1. Unzip. Open an empty folder in Claude Code (or any coding agent) and copy this `bushwick-site-skill` folder into it (or install it as a skill: put it in `~/.claude/skills/` or the project's `.claude/skills/`).
2. Say: **"Build the Bushwick Tattoo site using the bushwick-site-skill. Follow SKILL.md from top to bottom, read every referenced file before building that part, and don't stop until the QA checklist passes."**
3. When the preview on Vercel looks right, follow `references/deploy/deploy-vercel.md` to move the domain, then cancel GoHighLevel.

## Inside
- `SKILL.md`: entry point and build order
- `references/`: one file per rule set, page and section
- `assets/photos/`: 43 photos from the live site
- `assets/screenshots/`: 51 reference screenshots
- `master-prompt.md`: the same spec as one long prompt

## Before cancelling GoHighLevel
Download the original images from GHL's Media Library. The photos here are captures at the size the site shows them. The hero background, CTA background and clean before/after photos especially should come from there (see `references/assets/assets.md`).
