# Ethan Buranday · Portfolio

A personal portfolio styled like a classic Windows XP-era desktop. Projects are desktop icons, each opening in its own window, and right-clicking anywhere shows my contact info.

**Live:** https://ethan-buranday.github.io/

## Adding a project

All content lives in [`js/projects.js`](js/projects.js). To add a project, copy an entry in `PROJECTS`, give it a unique `id`, and fill in:

| Field | What it does |
| --- | --- |
| `title`, `icon`, `tagline` | Name, icon (built-in name or an image path) and subtitle |
| `oneLiner` | Highlighted summary at the top of the window |
| `links` | Items in the "Project Links" side panel, each with a short description |
| `sections` | Headings with `paragraphs` and/or bullet `items` |
| `banner` | Wide image at the top of the window, with `src` and `alt` |
| `gallery` | Images, each with `src`, `caption` and `alt` |
| `notice` | Optional warning box at the top (a link can also have a `status` label) |
| `builtWith` | Tech tags |
| `desktop: false` | Optional: keep it off the desktop (still in Start menu and My Projects) |

The desktop icon, Start menu entry, My Projects folder entry and window are all generated from that entry. Each window also has a shareable link, e.g. `/#game-pulse`.

## Running locally

No build step. Serve the folder with any static server, e.g.:

```bash
npx serve .
```
