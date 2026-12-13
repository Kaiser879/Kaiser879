# Display notes & sources

Original SVG artwork created for Kaiser879. The terminal window, window dots, syntax-highlighted buffer, line-number gutter, status line, telemetry panel and tmux strip are newly drawn vector art, not screenshots or imported assets.

## Visual references

- [Vim](https://www.vim.org/) — the buffer, gutter, tilde column, status line and `-- INSERT --` conventions that the artwork imitates. This is an illustration, not a plugin or a working editor.
- [tmux](https://github.com/tmux/tmux) — the window-list status bar look in the footer strip.
- [neofetch](https://github.com/dylanaraps/neofetch) — the user-then-facts column layout of the telemetry panel.

The earlier TempleOS-inspired artwork, and the `github-cool-readme` card renderer it was paired with, are no longer used. Those cards are fixed 450 by 219 OLED panels, so they could not sit inside a 960-wide terminal layout; the panel is now drawn by `scripts/telemetry.mjs` from the same public API data.

## Public project facts

Checked against the [public repository API](https://api.github.com/users/Kaiser879/repos?per_page=100) on 2026-12-13: weave, AirBlued, MeM, Linux-gaming-guide, and YourNextBinge. Introductory interests summarize those public projects, not proficiency claims. The portfolio link and display name were supplied in the parent session's public-profile research. The code in the hero is illustrative placeholder text, not a real source file.

## Telemetry panel

- `scripts/telemetry.mjs` reads two public endpoints: `/users/Kaiser879` and `/users/Kaiser879/repos?type=owner`. Private repositories are never requested and never named.
- `repos`, `stars` and `top repo` count this account's public, non-fork repositories only.
- Languages are one vote per repository, by the primary language GitHub reports for it. Markup, stylesheets and prose are left out so a documentation repository does not outweigh actual code: `CSS`, `SCSS`, `Less`, `HTML`, `TeX`, `Markdown`, `Dockerfile`, `Makefile`, `Shell`.
- Shares are rounded to whole numbers that total 100.
- The panel is refreshed by `.github/workflows/telemetry.yml` on manual dispatch, and when its script or workflow changes. It is not on a schedule, so the numbers update when someone runs it.

## Implementation notes

- Hero: `assets/vim-session.svg`, `viewBox="0 0 960 600"`.
- Telemetry: `assets/telemetry.svg`, `viewBox="0 0 960 300"`, generated.
- Footer: `assets/tmux-status.svg`, `viewBox="0 0 960 96"`.
- GitHub dark terminal palette: `#0d1117` background, `#161b22` chrome, `#c9d1d9` foreground, with green, cyan, orange and lavender syntax accents.
- System monospace fonts; no external images, fonts, scripts, or `foreignObject`.
- Only the block cursors animate. They stay visible without CSS and stop moving for `prefers-reduced-motion`.
- Every label in the artwork is decorative; project and portfolio links remain native Markdown outside the SVG.
