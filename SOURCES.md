# Display notes & sources

Original SVG artwork created for Kaiser879. The terminal window, window dots, syntax-highlighted buffer, line-number gutter, status line and tmux strip are newly drawn vector art, not screenshots or imported assets.

## Visual references

- [Vim](https://www.vim.org/) — the buffer, gutter, tilde column, status line and `-- INSERT --` conventions that the artwork imitates. This is an illustration, not a Vim plugin or a working editor.
- [tmux](https://github.com/tmux/tmux) — the window-list status bar look in the footer.
- [github-cool-readme](https://github.com/pedrocatalao/github-cool-readme) — stats-card renderer. Card generation runs in this repository's workflow; the README only references the published output.

## Public project facts

Checked against the [public repository API](https://api.github.com/users/Kaiser879/repos?per_page=100) on 2026-12-13: weave, AirBlued, MeM, Linux-gaming-guide, and YourNextBinge. Introductory interests summarize those public projects, not proficiency claims. The portfolio link and display name were supplied in the parent session's public-profile research. The code in the hero is illustrative placeholder text, not a real source file.

## Implementation notes

- Hero: `assets/vim-session.svg`, `viewBox="0 0 960 600"`.
- Footer: `assets/tmux-status.svg`, `viewBox="0 0 960 96"`.
- GitHub dark terminal palette: `#0d1117` background, `#161b22` chrome, `#c9d1d9` foreground, with green, cyan, orange and lavender syntax accents.
- System monospace fonts; no external images, fonts, scripts, or `foreignObject`.
- Only the block cursors animate. They stay visible without CSS and stop moving for `prefers-reduced-motion`.
- Every label in the artwork is decorative; project and portfolio links remain native Markdown outside the SVG.
- Stats are public-only by intended configuration. Language mix is not a skills assessment. The contribution calendar may follow GitHub's own visibility semantics; no private project names are included here.
