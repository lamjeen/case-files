# Case Files

A detective game for the browser. Search locations, question suspects, connect the evidence, then prove your case in court. Play solo, or as a team of 2 to 5 people on one phone.

Play it here: https://detective.lamj.dev

Pitch video: https://youtu.be/UW706x5XhnI

## Status

- Case A, *The Charming Stranger* (1975): playable from start to finish.
- Case B, *The Cold File* (2024): still in development and locked in the menu.

All names, places and characters are fictional. The cases are inspired by real investigations and have no graphic content.

## How to play

1. Read the morning briefing.
2. Spend action points on locations, interviews, records and lab tests.
3. Connect two cards on the board to prove a deduction.
4. End the day and repeat.
5. Choose one suspect and up to four pieces of evidence for court. The defense attacks the weak ones.

## Run it locally

There is no build step. Start a static server in this folder:

```bash
python3 -m http.server 8742
```

Then open http://localhost:8742

## Run the tests

You need Node.js 22 or newer. There is nothing to install.

```bash
npm test
```

GitHub Actions runs the same tests on every push.

## Project structure

| Path | Contents |
| --- | --- |
| `index.html`, `style.css` | Page, look and animations |
| `engine.js` | State, game rules, every screen, sound |
| `case-a.js`, `case-b.js` | Case content: cards, locations, interviews, mini-games, court |
| `assets.js`, `assets/` | Images, icons and sounds |
| `art.js` | SVG art drawn in code |
| `credits.html` | Credits page |
| `tests/` | Automated tests |
| `alat/` | Team tools: asset gallery, sound player, style guide, contrast and size checks |
| `docs/` | PRD, architecture, deployment, visual design, test guide and known issues |

Most files in `docs/` are in Indonesian.

## Team (class 5TIMA, Universitas Internasional Batam)

| Name | Student ID | Work in this repository |
| --- | --- | --- |
| Lam Jeen Sin Anthony | 2432070 | Game code, plan, architecture and deployment docs |
| Xlhynz | 2432059 | PRD, asset notes, asset gallery, sound player, credits page |
| Devin Ng | 2432012 | Test setup, file, asset and case data tests, GitHub Actions |
| Nicholas Syahputra | 2432050 | Style guide, component page, contrast and asset size checks |
| Muhammad Anugrah Wahyu Saputra | 2432003 | Lineup, deduction and court tests, Case A walkthrough, known issues |

We built this project with help from Claude Code. The rules for the AI are in `CLAUDE.md` and the plan is in `plan.md`.
