<!-- ===== TAB: Tab 1 ===== -->

# Case Files: Detective Game PRD

7 Dec 2026 · @Xlhynz

## Overview

"Case Files" is a single page web detective game with two cases inspired by real investigations, playable offline on one device, solo or in a group. It is one of two candidate projects; the other is Doc.

|  | Notes |
| --- | --- |
| Genre | Investigation, solo or co-op |
| Modes | Solo, group on one phone, optional online |
| Play time | 20 to 30 minutes per case |
| Strengths | Stands out in class, clear educational angle, research already done |
| Risks | Writing cases where clues make sense takes time; more screens and mini-games to build |

Tech approach:

1. One web app (HTML, CSS, JavaScript, or React if the vibecode tool prefers it).
2. All game content lives in data files (JSON), so new cases need no new code.
3. Progress saved in browser storage so a player can continue later.
4. Free hosting on GitHub Pages, Netlify or Vercel, so the lecturer just opens a link.
5. Mobile first layout, since group mode is played by passing one phone around.

## Product summary

"Case Files" is a detective game where players reconstruct two investigations inspired by real cases, using the forensic methods that actually solved them, then argue the case in court.

Problem it solves: most crime content online turns real cases into entertainment or jokes. This game flips it: players learn how cases are really solved, why some forensic methods are trusted and others are not, and the ethics behind them, without any violent content.

Target players:

1. Students and friends aged 17 and up who like mystery games, escape rooms or co-op mystery games.
2. The lecturer and classmates as the first audience (class assignment).

Goals:

1. A complete, playable game with 2 cases that each take 20 to 30 minutes.
2. Players finish a case understanding at least one real forensic method and one limitation of it.
3. Works solo and as a group game on one device.

Success criteria:

| Measure | Target |
| --- | --- |
| Cases playable start to finish without bugs | 2 of 2 |
| Playtesters who finish a case | 8 of 10 |
| Playtesters who can name the method that solved the case afterward | 7 of 10 |
| Group mode tested with a real group | At least 1 session of 4+ players |
| Load time on a phone | Under 3 seconds |

Content rules (non-negotiable):

1. All names, places and characters are fictional. Real cases are only credited on the end screen as "inspired by".
2. No gore, no descriptions of violence, no victim imagery. Crimes are described as "missing", "attacked" or "killed" only, never shown.
3. No real victim appears as a character.

## Story and world

Both cases live in one fictional place, Halden Valley, and are linked by two generations of detectives: Rosa Lin solves Case A in 1975, and the deputy she trained, Dana Holt, mentors the player through Case B in 2024.

The frame: the game is the Halden Valley Investigations Archive. The player opens old case boxes and relives each investigation from the lead detective's point of view.

|  | Case A: The Charming Stranger | Case B: The Cold File |
| --- | --- | --- |
| Year | 1975 | 2024 (crimes from 1978 to 1988) |
| Player character | Detective Rosa Lin, Maple Ridge Sheriff's Office, 31, the only woman detective in the county | Theo Barker, 26, new analyst at the Halden State Bureau Cold Case Unit |
| Mentor or boss | Sheriff Dale Merrick, gruff, wants a quick arrest | Dana Holt, 64, retiring in 30 days, chased this case her whole career |
| Tone | Old school police work, typewriters, phone calls, paper files | Modern lab work, databases, family trees, ethics |
| Theme | One small detail on an ordinary night breaks a big case | Science and patience solve what memory could not |
| Inspired by | Ted Bundy investigation | Golden State Killer investigation |

Story threads that connect the cases:

1. In Case B, the 1979 "Hillside Prowler" files carry handwritten sticky notes from Rosa Lin. Each note is a hint the player can open.
2. Dana Holt was a rookie deputy under Rosa in 1979 and in 1982 was the first to suspect the Prowler and the Coast Shadow were one man. Nobody believed her.
3. On Day 5 of Case B, the player can visit Rosa, now 82, who gives one key memory about the Prowler's escape routes.
4. Final scene of Case B: Dana's retirement day. She places the closed file next to Rosa's Case A box in the archive. Credits roll over the archive shelves.

Recommended order: Case A first (teaches the basic controls), then Case B. Both are unlocked from the start.

Writing style for all in-game text: short sentences, plain English, no graphic detail. Victims are described as missing, attacked or killed, never shown.

## Game modes

Solo is the main mode and must ship; group on one phone is second priority; online is a bonus only if time allows.

| Mode | Players | Priority | How it plays |
| --- | --- | --- | --- |
| Solo Investigation | 1 | Must have | Play Case A or B as the lead detective, with limited action points per day, ending in a courtroom |
| Group: Detective Team (co-op) | 2 to 5, one phone | Should have | Everyone plays Case A or B together as one investigation unit. Each player is a specialist who sees different information, the team shares action points and must agree on the case in court |
| Online rooms | 4 to 8, own phones | Nice to have | Same as group mode but with room codes, using PeerJS (no server) or Firebase free tier |

Group mode "Detective Team" in detail (no hidden traitor, no bluffing: everyone works the same case, like a real task force):

1. Roles: each player picks a specialist role. With fewer than 4 players, one person holds two roles.

    | Role | Only they can | Why it matters |
    | --- | --- | --- |
    | Lead Detective | Choose locations to visit, make the final accusation, break ties | Keeps the team focused and decides when to go to court |
    | Forensic Scientist | Play the lab mini-games and see each clue's reliability rating early | Warns the team when evidence is weak |
    | Records Analyst | Search receipts, tip lists, census and family tree records | Builds timelines and narrows suspects |
    | Interviewer | Run interviews and see extra hints (hesitation, contradictions) | Spots lies and unlocks follow up questions |

2. Private results: when a role finishes an action, the result appears on a "for your eyes only" screen. The phone goes to that player, they read it alone, then explain it to the team out loud. Nobody else sees the screen. This forces real discussion, like detectives briefing each other.
3. Shared action points: number of players + 1 per day, minimum 4. Each morning the team holds a briefing, agrees on a plan, and the Lead Detective assigns actions.
4. Pressure events: some days bring outside pressure (the press leaks a suspect's name, the chief demands an arrest by tomorrow). The team can rush to court early or resist and keep investigating.
5. Court as a team: the team agrees on one suspect and up to 4 pieces of evidence. Each specialist then "testifies" by answering one question about the evidence they found (for example, why a hair comparison is weaker than DNA). Wrong answers let the defense attack that evidence.
6. Shared result: one verdict and score for the whole team, plus a Teamwork rating based on how many specialists' findings were used in the final case.
7. End screen shows each role's key contribution and the "inspired by real events" facts, same as solo.

## Core loop and mechanics (solo)

Each case runs as a series of investigation days with limited action points, so the player cannot check everything and must choose what to follow.

Core loop:

1. Read the day's briefing (new tip, new report, or a call from another department).
2. Spend action points on: visiting a location, interviewing a person, sending evidence to the lab, searching records.
3. New evidence goes into the Evidence Board, where the player links clues to suspects or to each other.
4. End of day: a short summary, then the next day starts.
5. When the player thinks they are ready (or the final day arrives), they go to Court.

Mechanics:

| Mechanic | Rules |
| --- | --- |
| Action points | 4 per day, 6 to 7 days per case. Most lab tests cost 2, other actions cost 1 |
| Evidence Board | Drag a clue onto a suspect or another clue to create a link. Correct links unlock hints; wrong links cost nothing but are counted for the score |
| Lab mini-games | Short puzzles (30 to 90 seconds): hair or fiber microscope compare, bite mark overlay, DNA band compare, family tree builder, receipt timeline |
| Reliability rating | Every piece of evidence has a hidden reliability (High, Medium, Low). It is revealed after the player uses it in court |
| Red herrings | Each case has 3 to 4 misleading clues that point at innocent suspects |
| Interviews | Pick 1 of 3 questions per interview. Some answers only unlock after the player has found related evidence |
| Court | Choose the suspect, then pick up to 4 pieces of evidence to present. Defense objects to weak evidence |

Scoring (shown on the end screen):

1. Verdict: correct suspect convicted (required to "win").
2. Case strength: how strong the presented evidence was.
3. Scientific integrity: how much of the case relied on Low reliability methods. Winning with weak science gets a warning, not a full score.
4. Efficiency: action points left over.
5. Rank: Rookie, Detective, Inspector, Legend.

Wrong accusation: the case ends with the real culprit still free and an explanation of which clue the player missed. They can retry from an earlier day.

## The two cases at a glance

Each case is a complete, playable script in its own tab; this section is the summary.

|  | Case A: The Charming Stranger | Case B: The Cold File |
| --- | --- | --- |
| Hook | Three students vanish from three college towns in 1975. Each town thinks it is a local case | Two nicknamed offenders terrorised the valley from 1978 to 1988. Nobody was ever charged |
| Culprit | Adrian Vale, 28, polite law student | Gerald Marsh, 74, retired security guard |
| Innocent suspects | Marcus Doyle, Leon Pratt, Simon Kerr | Dennis Ward, Frank Marsh, Raymond Ellis, Victor Hale |
| Key breakthrough | A night traffic stop plus a survivor who escaped | A frozen evidence kit plus distant cousins on a DNA site |
| Days | 6 days, 4 action points per day | 7 days, 4 action points per day |
| Mini-games | Map pins, sketch builder, tip list cross check, lineup, hair microscope, handcuff key test, bite overlay, receipt timeline | Pattern sort, DNA marker compare, evidence freezer, relationship estimate, family tree, suspect filter, stakeout |
| Court | Trial for the kidnapping of Clara Moss and abduction of June Alvarez | Plea deal decision and victim statements |
| Lesson | Eyewitnesses and "expert" pattern matching can mislead | DNA needs a database, and genealogy raises privacy questions |

Full scripts: Case A script and Case B script.

## Case research basis

Every stage in both cases mirrors a real investigative step from the Ted Bundy case (Case A) and the Golden State Killer case (Case B); the full research with sources is in Doc.

Case A, real facts behind each stage:

| Game stage | Real event | Real outcome |
| --- | --- | --- |
| Case Board | Women went missing in Washington, Oregon, Utah and Colorado in 1974 to 1975; each agency held its own files | Cases were not linked until after an arrest |
| The Survivor | Carol DaRonch escaped a man posing as a police officer near Salt Lake City, November 8, 1974 | Her identification became the core of the first conviction |
| Night Patrol | Utah trooper Bob Hayward stopped a tan VW Beetle driving without lights on August 16, 1975; found a crowbar, handcuffs, rope and a mask | Arrest for evading police |
| The Phone Call | Hayward told his brother Pete, who ran Salt Lake County detectives; Bundy's name was already on a Washington suspect list | Multi state investigation began |
| Lineup and Lab | DaRonch picked Bundy from a lineup on October 2, 1975; hair from his car was linked to a Colorado victim | Kidnapping conviction in 1976 (1 to 15 years); Colorado murder charge |
| Court | Chi Omega trial, Miami, 1979: dentist Richard Souviron testified Bundy's teeth matched a bite mark, and admitted the method is "part art and part science" | Death sentence July 1979; bite mark analysis is now widely discredited |
| Lake City trial (background) | Fiber evidence linked his clothes, a stolen van and the victim, 1980 | Third death sentence; executed January 24, 1989 |

Case B, real facts behind each stage:

| Game stage | Real event | Real outcome |
| --- | --- | --- |
| The Archive | Police chased the "Visalia Ransacker", "East Area Rapist" and "Original Night Stalker" as separate offenders, 1974 to 1986 | Crimes stopped in 1986, unsolved |
| The DNA Lab | In 2001, DNA tests by criminalist Paul Holes showed the East Area Rapist and Original Night Stalker were the same man | Case renamed EARONS; still no name, no database match |
| The Freezer | A Ventura County pathologist froze a duplicate kit from a 1980 double murder | The only sample usable for genealogy decades later |
| Genealogy Search | Holes uploaded the profile to GEDmatch; genetic genealogist Barbara Rae-Venter also searched other sites | 10 to 20 distant relatives, about third cousins |
| Family Tree Builder | Team traced back to great great great grandparents from the early 1800s and built about 25 trees | Narrowed to Joseph DeAngelo, a former police officer |
| The Stakeout | April 18, 2018: car door handle swabbed at a Hobby Lobby; April 23: tissue from his trash matched | Arrested April 24, 2018 |
| Court | Pleaded guilty June 29, 2020 to 13 murders to avoid the death penalty; three days of victim statements | Life without parole, August 21, 2020 |
| Ethics ending | GEDmatch switched to opt in for police searches in May 2019; US DOJ interim policy in September 2019 | Ongoing privacy debate |

What the game changes on purpose: all names, places and dates; the culprit's job in Case B (security officer instead of police officer); no real victims, and no violence shown.

## Screens, data, tech and milestones

The game has 16 solo screens plus 4 team screens, all reading from one JSON file per case, built in four weekly milestones. Every screen's layout, elements and behaviour are in Screens.

Case data format (one file per case):

```
{
  "id": "case-a",
  "title": "The Charming Stranger",
  "daysTotal": 6,
  "pointsPerDay": 4,
  "suspects": [{"id": "vale", "name": "Adrian Vale", "bio": "...", "isCulprit": true}],
  "locations": [{"id": "campus", "name": "Maple Ridge College", "unlockDay": 1, "clues": ["tan-car-witness"]}],
  "clues": [{"id": "receipts", "text": "...", "pointsTo": "vale", "reliability": "high", "redHerring": false}],
  "interviews": [{"person": "clara", "questions": [{"q": "...", "a": "...", "requires": "tan-car-witness"}]}],
  "labTests": [{"id": "hair", "miniGame": "microscope", "cost": 2, "result": "..."}],
  "court": {"winningSet": ["survivor-id", "receipts", "tip-lists", "hair"]},
  "realCase": {"inspiredBy": "...", "facts": ["..."], "sources": ["..."]}
}
```

Tech:

1. Stack: React + Vite or plain HTML/JS, whichever the vibecode tool handles best. No backend for solo and one phone group mode.
2. Saving: browser storage (localStorage) for progress and settings.
3. Online rooms (bonus): PeerJS or Firebase Realtime Database free tier.
4. Hosting: GitHub Pages, Netlify or Vercel, all free.
5. Art: simple flat illustrations or icons, case photos replaced with drawn evidence cards (no real photos of real people).

Milestones:

| Dates | Goal | Done when |
| --- | --- | --- |
| Tue Dec 8 to Wed Dec 9 | Setup and skeleton | Repo and free hosting live; title, case select, briefing, map, top bar working from a Case A JSON file; art style locked |
| Thu Dec 10 to Fri Dec 11 | Case A core loop | Location search, interviews, evidence board with deductions, notebook, day end; Case A playable start to Day 6 without mini-games |
| Sat Dec 12 to Sun Dec 13 | Case A finished | Mini-games (case board, tip list, lineup, microscope, key fit, bite overlay), court, verdict, real case screen; first full playtest |
| Mon Dec 14 to Tue Dec 15 | Case B | Case B JSON plus its mini-games (pattern sort, DNA compare, freezer, relationship estimate, family tree, filter); stakeout as a simple choice screen |
| Wed Dec 16 | Team mode lite and polish | Team setup, role cards, Eyes Only screen; bug fixes; sound; deploy final link |
| Thu Dec 17 | Submit | Final playtest on phones, submit link and PRD |

Scope for a 9 day build:

1. Must have: solo mode, Case A and Case B complete, court and endings, deployed link.
2. Should have: Detective Team mode lite (setup, roles, Eyes Only, shared AP); testimony questions can be skipped.
3. Cut for now: online rooms, sketch builder (Clara's description becomes a ready made sketch card), stakeout timer game (becomes a choice of three options), music.

Suggested split for a team of four, working in parallel from Day 1: Builder (prompts the vibecode tool, owns the code), Content (types both case scripts into JSON), UI and art (portraits, scenes, icons, styling), QA and docs (playtests every evening, logs bugs, keeps the PRD current). Use the clickable HTML prototype as the visual reference for every screen.

Out of scope for this version: voice acting, 3D, accounts or login, more than 2 solo cases, AI generated suspects.

## Open questions

- [x] What is the deadline, and is it 4 weeks or less? The milestones assume 4 weeks.
- [x] Individual or group project? Group mode and online rooms only fit if there is time or teammates.
- [x] Which vibecode tool will be used, and does the lecturer require a specific stack?
- [x] Is the lecturer okay with cases inspired by real crimes? Worth confirming before building.
- [x] Detective or Island? Decide with the team after comparing both PRDs.



<!-- ===== TAB: Screens ===== -->

# Screens and UI

## Screen flow

The game has 16 screens; a player always moves from the Hub (the day screen) out to an activity and back, until they choose Court.

Solo flow:

1. S01 Title → S02 Mode select (Solo / Team) → S03 Case select → S04 Case intro (cold open + briefing file).
2. Each day starts on S05 Day Briefing, then goes to the Hub, S06 Case Map.
3. From the map the player opens: S07 Location search, S08 Interview, S09 Lab, S10 Records room. Each costs action points and returns to the map.
4. S11 Evidence Board and S12 Notebook can be opened from anywhere through the top bar (free, no action points).
5. When action points hit 0, S13 Day End summary shows, then the next S05.
6. The player can press "Go to Court" on the map at any time from Day 4; on the last day it is forced. S14 Court → S15 Verdict → S16 Real Case epilogue → back to S03.

Team flow adds: T01 Team setup (after S02), T02 Morning meeting (replaces S05), T03 Eyes Only reveal (after any role action), T04 Testimony (inside S14). Everything else is the same.

Save points: the game autosaves at the start of every day, so a player can close the browser and continue.

## Global UI and visual style

Every in-case screen shares one top bar and one look: a dark detective desk with paper files, designed portrait first for a phone (375 px wide) and centred on desktop.

Top bar (on every screen inside a case):

```
+------------------------------------------+
| [<] Day 3 / 6     ●●○○  2 AP left  [≡] |
| [Board]     [Notebook]     [Map]          |
+------------------------------------------+
```

| Element | Behaviour |
| --- | --- |
| Back arrow | Returns to the map; disabled during mini-games |
| Day counter | "Day 3 / 6" |
| Action point dots | Filled dot = AP left; dots pulse red when an action would use the last one |
| Board / Notebook / Map buttons | Free shortcuts; a badge shows new items since last opened |
| Menu [≡] | Settings, save and quit, text size, sound on or off |

Style guide:

| Token | Value | Use |
| --- | --- | --- |
| Background | #1E1F24 (dark desk) | All screens |
| Paper | #F3EBDD | Cards, files, notes |
| Ink | #2B2B2B | Text on paper |
| Accent red | #B23A3A | Important stamps, warnings, "CONFIDENTIAL" |
| Accent yellow | #E3B341 | Sticky notes, highlights, new badge |
| Reliability colours | High green #4C8C5A, Medium amber #C98A2B, Low red #B23A3A | Evidence card corner tag |
| Heading font | Special Elite (typewriter look, Google Fonts) | Titles, stamps |
| Body font | Inter | All readable text, minimum 16 px |

Shared components:

1. Evidence card: paper card 160 x 100 px with an icon, title, short text, reliability tag (hidden until revealed in court).
2. Character portrait card: flat illustrated head and shoulders, name, role, one-line description.
3. Dialogue box: speech bubble at bottom of screen, tap to continue, name tag on the top left.
4. Toast: small slide-in message, for example "New evidence added to the Board".
5. Confirm dialog: "This costs 2 AP. Continue?" with Yes / Cancel.
6. Sticky note hint: yellow note that unfolds when tapped (used for Rosa's notes in Case B).

Accessibility: all text at least 16 px, colour never the only signal (reliability tags also show the word), every tap target at least 44 px, a text size setting in the menu.

## S01 to S04: Title, mode, case select, case intro

These four screens get the player from launch into a case in under a minute, setting the mood with the archive frame.

S01 Title

```
+------------------------------+
|      HALDEN VALLEY           |
|   INVESTIGATIONS ARCHIVE     |
|                              |
|      [ CASE FILES ]          |  <- typewriter logo, stamp animation
|                              |
|   (archive shelves, dim)     |
|                              |
|      [  Open Archive  ]      |
|      [  Continue      ]      |  <- only if a save exists
|      [  Settings      ]      |
|  Content note: no graphic    |
|  content. Inspired by real   |
|  investigations.             |
+------------------------------+
```

Elements: logo, background illustration, 3 buttons, content note, soft ambient sound (rain, ticking clock).

S02 Mode select: two large cards side by side (stacked on phone). "Solo Investigation: you are the lead detective" and "Detective Team: 2 to 5 players, one phone". Each card has an icon (one figure vs group) and a Start button.

S03 Case select

```
+------------------------------+
|  ARCHIVE SHELF               |
|  +-----------+ +-----------+ |
|  | BOX 1975  | | BOX 2024  | |
|  | The       | | The Cold  | |
|  | Charming  | | File      | |
|  | Stranger  | |           | |
|  | 6 days    | | 7 days    | |
|  | ~25 min   | | ~30 min   | |
|  | Rank: --  | | Rank: --  | |
|  +-----------+ +-----------+ |
|  "Recommended first" ribbon  |
|  on Case A                   |
+------------------------------+
```

Elements: two case boxes (cardboard texture), title, year, length, best rank earned, "Inspired by real events" tag, tap opens S04.

S04 Case intro: a 3 to 4 panel cold open (still illustrations with captions, tap to advance), then the case file opens like a folder showing: case number, assigned detective photo, one-paragraph summary, list of known facts, and a "Begin Day 1" button. A Skip button is always visible.

## S05 to S07: Day briefing, case map, location search

The map is the hub of every day: the player sees where they can go, what it costs, and what is new, then searches locations for clues.

S05 Day Briefing

```
+------------------------------+
| DAY 3  •  Wed, Aug 13, 1975   |
| +--------------------------+ |
| | [portrait] Sheriff Merrick| |
| | "Highway patrol picked up | |
| |  a driver at 3 a.m. ..."  | |
| +--------------------------+ |
| NEW TODAY                    |
| • Location: Granger Heights  |
| • Interview: Adrian Vale     |
| • Records: DMV car list      |
|                              |
| [ Start the day (4 AP) ]     |
+------------------------------+
```

Elements: day and date, boss or mentor dialogue (1 to 3 lines), list of things unlocked today, start button.

S06 Case Map (the Hub)

```
+------------------------------+
| [top bar]                    |
|   ~ illustrated valley map ~ |
|  (Maple Ridge)   (Carrow)    |
|     ◉ 1 AP         ◉ 1 AP    |
|            (Westbrook)       |
|               ◉ NEW          |
|  [Sheriff's Office]          |
|     📞 Records  🔬 Lab  🗨 Int.|
|                              |
| [ End Day ]   [ Go to Court ]|
+------------------------------+
```

Elements: map illustration, location pins (cost label, NEW badge, greyed out with a tick when fully searched), office row with Records, Lab and Interview buttons, End Day, Go to Court (locked until Day 4, shows a lock icon).

S07 Location Search

```
+------------------------------+
| [top bar]                    |
|  MAPLE RIDGE COLLEGE LIBRARY |
| +--------------------------+ |
| | illustrated scene with   | |
| | 3 to 5 glowing hotspots  | |
| |   ✦ desk  ✦ bike rack    | |
| |   ✦ student  ✦ noticeboard| |
| +--------------------------+ |
| Tap a hotspot to inspect.    |
| Found: 2 / 4                 |
+------------------------------+
```

Elements: scene illustration, hotspots (tap opens a close-up card with text and "Add to Board" button), found counter. Visiting costs 1 AP; inspecting hotspots inside is free. Some hotspots only appear after a related clue is found (shown as a faint question mark).

## S08 to S10: Interview, lab, records room

Interviews and the lab are where most clues come from: interviews reward asking the right question at the right time, and the lab turns objects into evidence through short mini-games.

S08 Interview

```
+------------------------------+
| [top bar]                    |
|  [ big portrait ]            |
|  Megan Hart, ex-girlfriend   |
|  Mood: 😐 Guarded            |
| +--------------------------+ |
| | "I already told the      | |
| |  Carrow police..."       | |
| +--------------------------+ |
| Ask (2 of 3 left):           |
| [1] Where was Adrian on...   |
| [2] Did he ever wear a sling?|
| [3] 🔒 Show the police sketch |  <- locked until clue found
| [ Present evidence ]  [Leave]|
+------------------------------+
```

Elements: portrait with mood indicator (Calm, Guarded, Nervous, Hostile), dialogue box, 3 question buttons (each interview lets you ask 2 per visit), locked questions with the needed clue shown on tap, "Present evidence" button opens the evidence drawer so the player can confront the person with a clue (correct evidence triggers a new answer, wrong evidence drops mood). An interview costs 1 AP.

S09 Lab

```
+------------------------------+
| [top bar]                    |
|  FORENSIC LAB                |
|  Items waiting for testing:  |
|  [hair sample] [handcuff]    |
|  [apple core]                |
|                              |
|  Choose a test:              |
|  🔬 Microscope   2 AP        |
|  🔑 Key fit      1 AP        |
|  🦷 Bite overlay  2 AP       |
+------------------------------+
```

Elements: list of evidence items that can be tested, test buttons with AP cost, each opens its mini-game full screen. After the mini-game a lab report card appears (typed paper look) and goes to the Board.

Mini-game layouts (all 30 to 90 seconds, with a Hint button that costs nothing but lowers the score slightly):

| Mini-game | Layout | Player action | Win condition |
| --- | --- | --- | --- |
| Microscope compare | Split circle view, left is the evidence sample, right cycles through 3 reference samples | Swipe through references, mark 3 features (colour, medulla pattern, scale pattern) as "same" or "different" | Picks the reference that matches on all 3 |
| Key fit | Close-up of a handcuff and a ring of 5 keys | Drag a key into the lock | Correct key turns |
| Bite or pattern overlay | Photo of the mark with a transparent overlay of dental moulds on top | Drag and rotate the overlay, count matching points | Any answer is accepted; the expert later claims a "match" |
| DNA marker compare (Case B) | Table of 8 marker rows, two columns of number pairs | Tap "Match" or "No match" for each row | All 8 rows judged correctly |
| Family tree (Case B) | Ancestors at the top, empty slots below, record cards in a drawer | Drag record cards into the right slots | Tree complete down to living relatives |

S10 Records Room: a filing cabinet with drawers (DMV records, tip lists, receipts, census). Opening a drawer costs 1 AP and shows document cards; some documents feed mini-games (receipt timeline, tip list cross check).

## S11 to S13: Evidence board, notebook, day end

The Evidence Board is where the player thinks: cards are pinned to a cork board and joined with red string, and correct links unlock deductions.

S11 Evidence Board

```
+------------------------------+
| [top bar]                    |
| SUSPECTS (top row)           |
| [Vale] [Doyle] [Pratt] [Kerr]|
|   |  \                       |
|  red string links            |
|   |    \                     |
| [Receipts] [Tan car] [Sling] |
| [Cuff key] [Hair]   ...      |
|                              |
| Deductions: 3 / 7  💡         |
| [Filter: All | Person | Lab] |
+------------------------------+
```

Elements: suspect cards row, evidence cards (scrollable cork board, pinch to zoom on phone), drag from one card to another to draw a red string, a deduction pop-up when a correct pair is linked ("Deduction: Adrian lied about never visiting Westbrook"), deduction counter, filter tabs. Wrong links show a grey string and "No clear connection" (no penalty, but counted for the score). Long press a card to read it in full.

Deductions are the real progress system: each case has a fixed list (7 in Case A, 8 in Case B). Some deductions unlock new interview questions or locations.

S12 Notebook

```
+------------------------------+
| [top bar]                    |
| 📒 ROSA'S NOTEBOOK            |
| [People] [Places] [Timeline] |
| ---------------------------- |
| Mar 12  Ellen Price missing  |
| May 3   Nora Banks missing   |
| Jul 2   June Alvarez missing |
| Jul 26  Clara Moss escapes   |
| Aug 13  Vale stopped 3 a.m.  |
+------------------------------+
```

Elements: three tabs. People (every character met, portrait plus key facts learned), Places (every location, what was found), Timeline (auto-built list of dated facts). Written in the detective's handwriting font. Free to open.

S13 Day End: a short summary card ("Today you found 3 clues and made 1 deduction"), the boss's one-line reaction, a preview of tomorrow ("Tomorrow: the lab results come back"), and Next Day button. Autosave happens here.

## S14 to S16: Court, verdict, real case

Court is the finale: the player names a suspect, builds a case from up to 4 evidence cards, survives the defense's objections, and only then learns how reliable each card really was.

S14 Court, in four steps:

```
+------------------------------+
| HALDEN COUNTY COURT          |
| Step 2 of 4: Build the case  |
|  [judge]                     |
|  [defense]      [prosecution]|
| ---------------------------- |
| Accused: Adrian Vale         |
| Slots:  [ 1 ][ 2 ][ 3 ][ 4 ] |
| Drawer: [Receipts][Cuff key] |
|         [Hair][Lineup ID]... |
|                              |
|       [ Rest the case ]      |
+------------------------------+
```

1. Choose the accused: suspect cards, tap one, confirm.
2. Build the case: drag up to 4 evidence cards into slots. The order matters a little (strongest first gives a bonus).
3. Objections: the defense lawyer challenges 1 or 2 cards with a speech bubble ("Your Honor, the witness first said he had no mustache!"). The player chooses a reply from 3 options; a good reply keeps the card, a bad one weakens it.
4. Expert moment (Case A only): an expert offers a dramatic match. Accept or decline. Accepting raises Case Strength but lowers Scientific Integrity.

S15 Verdict

```
+------------------------------+
|  "We, the jury, find the     |
|   defendant..."              |
|        GUILTY                |  <- big red stamp animation
| ---------------------------- |
| Evidence used:               |
| Receipts       HIGH   ✓      |
| Lineup ID      MEDIUM ✓      |
| Hair compare   MEDIUM ✓      |
| Bite overlay   LOW    ⚠      |
| ---------------------------- |
| Case strength      82 / 100  |
| Scientific integrity 60/100  |
| Efficiency          3 AP left|
| Deductions          6 / 7    |
| RANK: INSPECTOR              |
| [Missed clues] [Real case →] |
+------------------------------+
```

Elements: verdict stamp, reliability reveal for each used card (cards flip over one by one), score bars, rank badge, Missed clues button (lists clues not found with the location), Retry from last day.

S16 Real Case epilogue: the archive box closes, then an "Inspired by real events" page: 4 to 5 short facts about the real case, what forensic lesson it taught, and the sources. A calm tone, no photos of real people. Ends with "Return to Archive".

## T01 to T04: Detective Team screens

Team mode reuses every solo screen and adds four, all built around passing one phone and keeping some information private.

T01 Team setup

```
+------------------------------+
| BUILD YOUR TASK FORCE        |
| Players: [-] 4 [+]           |
| 1 [Nadia     ] Lead Detective|
| 2 [Kevin     ] Forensic Sci. |
| 3 [Putri     ] Records       |
| 4 [Jason     ] Interviewer   |
|  (tap a role to swap)        |
| With 2 to 3 players, some    |
| players hold two roles.      |
| [ Start investigation ]      |
+------------------------------+
```

Elements: player count stepper, name fields, role dropdowns with role icon and one-line power, auto-merge rule for fewer players.

T02 Morning meeting (replaces S05): the day briefing plus a planning board where each available action is dragged to a role's lane. Shared AP pool shown at the top (players + 1, minimum 4). A 2 minute optional timer. "Lock in plan" button.

T03 Eyes Only

```
+------------------------------+
|   🔒 FOR KEVIN ONLY          |
|   Forensic Scientist         |
|                              |
|   Pass the phone to Kevin.   |
|                              |
|   [ Hold to reveal ]         |  <- content shows only while pressed
+------------------------------+
```

After release: "Now tell your team what you found. Do not show the screen." The result still goes to the Board as a face-down card that flips once the player marks "Briefed the team".

T04 Testimony (inside court, after Build the case): each role gets one question about evidence they found. Example for the Forensic Scientist: "Why is the hair comparison weaker than a DNA test?" Three answer choices. Correct answers protect that card from objections. Results feed the Teamwork rating on the verdict screen.

## Assets checklist

About 60 art pieces and 12 sounds cover both cases; flat illustration style keeps it doable with AI image tools or free icon packs.

| Asset type | Case A | Case B | Shared | Notes |
| --- | --- | --- | --- | --- |
| Character portraits | 12 | 12 | 0 | Head and shoulders, 2 moods each (calm, stressed) |
| Location scenes | 8 | 7 | 0 | One illustration each with hotspot areas |
| Valley map | 1 (1975 style) | 1 (modern style) | 0 | Pins placed by data file |
| Evidence icons | 0 | 0 | 25 | Receipt, handcuff, hair, DNA tube, freezer box, tissue, etc. |
| Cold open panels | 4 | 4 | 0 | Still images, no violence, mood only |
| UI kit | 0 | 0 | 1 set | Buttons, cards, stamps, sticky note, cork board texture |
| Sounds | 0 | 0 | 12 | Typewriter, stamp, paper flip, rain, phone ring, gavel, page turn, success chime, fail thud, ambient office, ambient lab, courtroom murmur |
| Music | 0 | 0 | 2 tracks | Calm jazz loop (1975), low synth loop (2024), royalty free |

Rules: no real photos of real people or real crime scenes; all characters invented; free assets only (Google Fonts, free icon sets, royalty free music) with credits on a Credits screen.



<!-- ===== TAB: Case A script ===== -->

# Case A script: The Charming Stranger

This tab is the full design of Case A as it plays in the clickable prototype: a player guide, the rules of every game system, the story, each day's content, the answer keys and the team version. The game systems section is shared by every case, so Case B only needs new story content written into the same slots (see the Case template tab).

## Player guide

You are Detective Rosa Lin. In 6 days you must prove that three missing students from three towns were taken by the same man, then convince a jury.

1. Each day starts with a briefing from Sheriff Merrick. It tells you what is new today.
2. You get 4 action points (AP) a day. Visiting a place, interviewing someone or opening a record costs 1 AP; most lab tests cost 2. You can never do everything, so choose.
3. Places: tap the glowing spots in the scene to inspect them. Inspecting is free once you are there, and you can revisit a place for free later.
4. Interviews: ask questions one by one. Some questions stay locked until you find a related clue. You can also present a card to the person; the right card gets a new reaction.
5. Every clue you find becomes a card on the Evidence Board. Tap a card to read it.
6. Deductions: tap one card, then the card it fits with. If they belong together, both get the same coloured pin and you prove a deduction. There are 7 to find. Open "Your goal" at the top of the Board to see hints and what each deduction is for.
7. Clearing suspects: some cards make an innocent man look guilty. Find his alibi card and connect the two to clear him.
8. Locked actions show what they need. Tap one to see the reason, for example the warrant for Adrian's apartment.
9. The Notebook keeps your timeline, everyone you have met and how much of each place you searched.
10. End the day when you are out of AP. The game saves every morning, and a lost trial lets you retry from an earlier day.
11. Court opens on Day 4 and starts by itself at the end of Day 6. Pick the accused and up to 4 cards, answer the defense lawyer's objections, then decide whether to trust the expert. The verdict shows how strong and how scientific your case was.

Stuck? On the Board, "Highlight one connection" points at two cards that fit. It costs nothing in the prototype.

## Game systems and rules

These rules are the same for every case; only the numbers and the story content change.

| System | Rule in the prototype | What a case must provide |
| --- | --- | --- |
| Days and AP | Solo: 4 AP a day. Team: players + 1, minimum 4 (2 or 3 players 4, 4 players 5, 5 players 6). AP does not carry over | Number of days, briefing text per day, day end teaser line |
| Actions | Each action has a day it opens, a cost, and an optional requirement. Types: place, interview, record (gives cards straight away), lab or mini-game | Action list with day, cost, requirement and the reason shown when locked |
| Locked actions | Shown with a dashed border and the reason. Tapping shows the reason; the warrant opens its own screen | A short reason for every requirement |
| Places | A scene with 2 to 4 hotspots. Visiting costs AP once; inspecting and revisiting are free | Scene type, hotspot names, positions and the text or card each gives |
| Interviews | 2 or 3 questions, each giving a line and maybe a card. Questions can be locked behind a card. Present evidence gives special replies for chosen cards; one can end the interview | Portrait, opening line, questions, present-evidence replies, mood changes |
| Cards | Title, text, reliability (High, Medium, Low or Context). Reliability stays hidden until court | Card list with IDs |
| Evidence Board | Cards show titles only; tapping opens one. Tap two cards to try a connection. A correct pair proves a deduction or clears a suspect and both cards get the same coloured pin. The page only scrolls to the top after a connection | Deduction list: name, hint, what it unlocks, valid card pairs |
| Your goal panel | Folding panel listing every deduction as ? (not found), ! (both cards on the Board) or a pin (proven) | Hint and "what it is for" line per deduction |
| Suspects | Each innocent suspect has a suspicious card and an alibi card. The suspect card shows: no evidence, under suspicion, alibi found, or cleared. It never names the cards | One suspicious card and one alibi card per innocent suspect |
| Hints | "Stuck? Highlight one connection" marks one ready pair. New-card pop-ups say when a connection becomes possible | Nothing extra |
| Case map | Folding map on the Board: red pins for victims, yellow pins for sightings, added as cards are found | Town positions, which cards create pins |
| Notebook | Timeline (dated facts unlocked by cards), People (portrait grid, met or not met, with a counter), Places (block progress per place), Team (team mode only) | Timeline entries, people list with unlock condition, places list |
| Day end and saves | Summary of cards and deductions found today, teaser for tomorrow. Autosave every morning; retry from an earlier day after a bad verdict | Teaser line per day, retry day per ending |
| Court | Pick the accused and up to 4 cards. Defense objects to the 2 weakest cards with 3 replies each. Then the expert moment (Case A). Verdict shows reliability of each card, Case Strength, Scientific Integrity, deductions, rank and ending | Charges and which cards prove them, objections, endings |
| Scoring | Strength: High 25, Medium 15, Low 8, Context 5; good objection reply +5, accepted expert +15; max 100. Integrity starts at 100: Low card −20, expert −25. Guilty needs Strength 60+ and at least one charge proven. Rank from the average of both scores: Legend 90+ with all deductions, Inspector 75+, Detective 60+, Rookie below | Card reliabilities |
| Real case screen | 4 to 5 real facts and a note that no real victims are shown | Facts and sources |

## Overview, cast and the truth

In August 1975, Detective Rosa Lin has six days to prove that three missing students from three towns were taken by the same man, Adrian Vale, before the sheriff closes her file.

Cold open (4 panels):

1. A college library at night, lights going off. Caption: "Maple Ridge, March 1975."
2. Three newspaper clippings from three towns, each a small story on a back page.
3. A tan two door car passing under a streetlight, no face visible.
4. Rosa at her desk with a single file. Sheriff Merrick: "Six days, Lin. Then it goes back in the drawer."

Cast:

| Character | Role | Personality | Secret or key info |
| --- | --- | --- | --- |
| Rosa Lin | Player, Maple Ridge detective, 31 | Calm, stubborn, takes notes on everything | None |
| Sheriff Dale Merrick | Boss | Impatient, wants an arrest, not a theory | Doubts Rosa but backs her if she brings proof |
| Adrian Vale | Culprit, 28, law student at Maple Ridge College | Charming, helpful, over polite, never raises his voice | Drives a tan 1971 Ardent Comet; owns a fake mustache and an arm sling he does not need |
| Clara Moss | Survivor, 18, shop assistant | Shy, avoids eye contact, brave | Escaped a fake police officer on July 26 with one handcuff still on her wrist |
| Marcus Doyle | Red herring, 34, campus groundskeeper | Nervous, defensive about his past | Old theft record; was working the night shift on March 12 |
| Leon Pratt | Red herring, 41, travelling salesman | Loud, friendly, talks too much | Also drives a tan Comet; was out of state on July 2 and July 26 |
| Simon Kerr | Red herring, 25, Nora Banks' ex-boyfriend | Angry, grieving | No alibi for May 3, but working a hospital night shift on July 26 |
| Megan Hart | Witness, 26, Adrian's ex-girlfriend in Carrow | Guarded, scared, then relieved | Reported Adrian to Carrow police after seeing the sketch |
| Trooper Hank Ostrow | Witness, highway patrol | By the book, dry humour | Stops Adrian's car on Day 3 |
| Det. Walt Ostrow | Helper, Carrow police, Hank's brother | Tired, has a huge tip pile | Adrian is on his tip list |
| Dr. Victor Sandoval | Expert witness, dentist | Very confident, theatrical | Claims a "certain" bite match on an apple core |
| Paul Greer | Defense lawyer | Sharp, polite, finds every weak spot | Attacks eyewitness memory and the expert |

The three missing students (never shown, only in files): Ellen Price, 19, Maple Ridge College, last seen leaving the library on March 12. Nora Banks, 21, Carrow State nursing student, last seen in the campus parking lot on May 3. June Alvarez, 20, Westbrook Teachers College, last seen after evening class on July 2.

The truth (what really happened, hidden from the player):

| Date (1975) | Event |
| --- | --- |
| Jan | Adrian moves from Carrow to Maple Ridge for law school. Megan Hart, his ex, stays in Carrow |
| Mar 12 | Wearing his arm sling, Adrian asks Ellen to help carry books to his car at the library. She is never seen again. He eats an apple while waiting and drops the core near the bike rack |
| May 3 | Adrian visits Carrow, approaches Nora in the parking lot with the same sling trick |
| Jul 2 | Adrian drives to Westbrook, buys gas at Comet Oil at 7:40 pm with his card, approaches June after class |
| Jul 26 | At Halden Mall, posing as "Officer Roberts" with a fake mustache, he tries to handcuff Clara in his car. She escapes with one cuff locked on her wrist |
| Aug 13, 3 a.m. | Trooper Ostrow stops him driving without lights in Granger Heights |
| Aug 14 | Released on bail, Adrian cleans his car and sells it to a teenager, Kyle Benson |

Deductions to find (7): D1 Same pattern in three towns. D2 The sling is a trick. D3 Clara's attacker drove a tan Comet. D4 Adrian is on two towns' tip lists. D5 Adrian lied about never going to Westbrook. D6 The cuff key from Adrian's car opens Clara's cuff. D7 June's hair was in Adrian's car.

### Answer key: deductions, suspects and the warrant

Every deduction except D4 is made by connecting two cards on the Board; any pair listed works.

| Deduction | Hint shown to the player | Valid card pairs | What it is for |
| --- | --- | --- | --- |
| D1 Same pattern in three towns | Two files from other towns describe the same kind of man | A06 Carrow file + A07 Westbrook file | Merrick backs your theory; needed for Legend |
| D2 The sling is a trick | Someone wore a sling they did not need | A18 Sling on the seat or A29 Megan's closet memory, with A01 Library witness, A04 Ellen's diary or A15 Westbrook classmate | Warrant ground |
| D3 Clara's attacker drove a tan Comet | Someone at the mall saw his car | A11 Clara's statement + A14 Mall worker | Warrant ground |
| D4 Adrian is on two towns' tip lists | Comes from Walt Ostrow's call | Finish the tip list mini-game (given after 3 tries) | Required for the warrant |
| D5 Adrian lied about Westbrook | Compare what he said with a receipt | A27 Adrian on Westbrook + A31 Comet Oil receipt | Charge 2 |
| D6 The key opens Clara's cuff | A lab test with Clara's cuff | A36 Key fit + A13 The handcuff | Charge 1 |
| D7 June's hair was in his car | A lab test on hair from the car | A35 Hair compare + A07 Westbrook file or A15 Westbrook classmate | Charge 2 |

| Innocent suspect | Suspicious card | Alibi card |
| --- | --- | --- |
| Marcus Doyle | R1 Doyle's record | A09 Shift log |
| Leon Pratt | R2 Pratt's tan car | A25 Pratt's receipts |
| Simon Kerr | R3 Kerr's missing alibi | A17 Kerr's July alibi |

Warrant for Adrian's apartment (Day 4): Judge Harlan signs only with D4 (Walt Ostrow's tip list) plus D2 or D3. The warrant screen lists the grounds with vague hints, never the exact cards.

## Day 1 and Day 2

Days 1 and 2 build the pattern: the player learns the three cases are connected and meets the survivor who saw the stranger up close.

### Day 1: Monday, August 11, 1975

Briefing (Sheriff Merrick): "The Price girl's been gone five months. Her parents call me every week. We've got a groundskeeper with a theft record working that campus. Start there." Auto card added: R1 Doyle's theft record.

| Action | Cost | Gives |
| --- | --- | --- |
| Visit Maple Ridge College Library | 1 | A01, A02, A03 |
| Visit Halden Hall (Ellen's dorm) | 1 | A04, A05 |
| Records: request files from Carrow and Westbrook | 1 | A06, A07, unlocks the Case Board mini-game |
| Visit Carrow State parking lot | 1 | A08 |
| Interview Marcus Doyle | 1 | A10, unlocks A09 in Records on Day 2 |

Clue cards:

| ID | Card | Text on the card | Reliability |
| --- | --- | --- | --- |
| A01 | Library witness | Desk clerk Tom Reyes saw Ellen leave around 9 pm, carrying a stack of books for "a polite guy with his arm in a sling", heading to the bike rack lot | Medium |
| A02 | Apple core | A deputy bagged a half eaten apple core by the bike rack on March 13. It is in the evidence locker | Low (used in court by the expert) |
| A03 | Volunteer flyer | Campaign office flyer: "Volunteers wanted, ask for Adrian." Pinned on March 1 | Context only |
| A04 | Ellen's diary | March 10 entry: "A nice guy with a broken arm asked me to help carry a box to his car. I said no, I was late. Felt bad about it." | Medium |
| A05 | Roommate statement | Ellen had no boyfriend, no money problems, and had booked a trip home for spring break. She did not run away | Medium |
| A06 | Carrow file | Nora Banks, May 3. A student saw a man "on crutches or in a sling" near a small tan car in the lot | Medium |
| A07 | Westbrook file | June Alvarez, July 2. A classmate saw June talking to a man who needed help carrying something after evening class | Medium |
| A08 | Carrow security guard | Guard Ben Sato saw a tan two door car parked in the faculty lot on May 3, could not read the plate | Medium |
| A10 | Doyle's tip | Doyle: "There's a law student, always helping the girls with their bags. Nice guy. Adrian something" | Medium |
| R1 | Doyle's theft record | Marcus Doyle, petty theft, 1969. Works the Maple Ridge campus | Red herring |

Interview: Marcus Doyle (mood starts Nervous)

1. "Where were you on the night of March 12?" Doyle: "Boiler room, night shift, eight to six. Ask my supervisor, it's all in the log." (unlocks A09 in Records)
2. "Why didn't you mention your record?" Doyle: "Because of exactly this. Six years ago I took a radio. That's it." (mood to Hostile, no clue)
3. "Seen anyone strange around the girls?" Doyle: "Strange, no. There's a law student, always helping the girls with their bags..." (gives A10)

Deduction D1: once A06 and A07 are on the Board, connecting them proves "Same pattern in three towns" (the separate Case Board mini-game was cut; the case map on the Board shows the pattern instead).

Day end: "Tomorrow: Halden Mall security wants to talk."

### Day 2: Tuesday, August 12, 1975

Briefing (Merrick): "Mall security called. Some girl says a fake cop tried to cuff her last month. Nobody followed up. Go see her."

| Action | Cost | Gives |
| --- | --- | --- |
| Interview Clara Moss (Halden Mall office) | 1 | A11, A12, A18 |
| Visit Halden Mall parking lot | 1 | A13, A14 |
| Visit Westbrook Teachers College | 1 | A15, A16 |
| Phone interview Simon Kerr | 1 | R3, A17 |
| Records: Doyle's shift log (if unlocked) | 1 | A09 |
| Any Day 1 action not taken | 1 | As Day 1 |

Clue cards:

| ID | Card | Text on the card | Reliability |
| --- | --- | --- | --- |
| A09 | Shift log | Boiler room log, March 12: Doyle signed in 7:58 pm, out 6:04 am, checked hourly by his supervisor. Clears Doyle | High |
| A11 | Clara's statement | July 26, Halden Mall. A man said he was "Officer Roberts", showed a badge, said her car was broken into, and walked her to his tan Comet. He snapped a cuff on one wrist; she kicked the door open and ran | Medium |
| A12 | Clara's description | Mid twenties, wavy brown hair, mustache that "looked glued on", shiny black shoes, very polite voice | Medium |
| A13 | The handcuff | Kessler Model 7 cuff, cut off Clara's wrist by mall security. Still locked, no key | High (object) |
| A14 | Mall worker | Ice cream stand worker saw a tan Ardent Comet speed out of the lot that night. Plate started with "HV 4" | Medium |
| A15 | Westbrook classmate | June helped a man with his arm in a sling carry a box toward the lot. "He was so nice about it" | Medium |
| A16 | Gas station sign | Comet Oil station right across from the college. Open late | Context (unlocks receipts search on Day 4) |
| A17 | Kerr's July alibi | Carrow General Hospital rota: Simon Kerr worked the night shift July 26 | High |
| A18 | Sling on the seat | Clara: "His arm was fine. But there was a sling on the back seat. I remember thinking that was weird" | Medium |
| R3 | Kerr's missing alibi | Kerr cannot account for the evening of May 3 | Red herring |

Interview: Clara Moss (mood starts Guarded; she looks at the floor)

1. "Can you tell me what happened?" (gives A11)
2. "What did he look like?" (gives A12)
3. Locked until A01 or A04 is on the Board: "Did he have a sling, or a hurt arm?" (gives A18)
4. Present evidence A13: "Is this the cuff?" Clara: "I still dream about the click." (mood to Calm, no new card)

Interview: Simon Kerr by phone (mood Hostile)

1. "Where were you on May 3?" Kerr: "Driving. Alone. Thinking about how I screwed it up with her. Arrest me." (R3)
2. "And July 26?" Kerr: "Working. Nights at Carrow General. Check it." (A17)

Deductions available: D2 "The sling is a trick" (link A04 or A15 with A18). D3 "Clara's attacker drove a tan Comet" (link A11 with A14).

Day end: "Tomorrow 3 a.m.: your phone rings."

## Day 3 and Day 4

Days 3 and 4 put a name to the stranger: a night traffic stop delivers Adrian Vale, and phone calls between towns show he was already on the radar.

### Day 3: Wednesday, August 13, 1975

Cold open (free cutscene, 3 a.m.): Trooper Hank Ostrow calls. "Tan Comet, no headlights, sitting outside a house in Granger Heights. I hit the lights, he took off, ran a stop sign. Pulled into a gas station. Polite as a choir boy. You'll want to see what's in this car."

Car search mini-game (free): an illustrated car interior with 4 hotspots. The player taps each one.

| ID | Hotspot | Card | Reliability |
| --- | --- | --- | --- |
| A19 | Glovebox | Registration: Adrian Vale, 1971 Ardent Comet, tan, plate HV 4471 | High |
| A20 | Trunk | Crowbar, coil of rope, garbage bags | Low (circumstantial) |
| A21 | Under passenger seat | Kessler Model 7 handcuffs with a small key ring (3 keys) | Medium |
| A22 | Back seat bag | A fake mustache and a nylon stocking cut into a mask | Low (circumstantial) |

Briefing (Merrick): "We booked him for evading. His lawyer will have him out by noon. You get one shot at him."

| Action | Cost | Gives |
| --- | --- | --- |
| Interview Adrian Vale (only today and Day 5) | 1 | A26, A27 |
| Visit Granger Heights | 1 | A23 |
| Records: DMV list of tan Comets | 1 | A24 |
| Interview Leon Pratt | 1 | R2, A25 |
| Any earlier action not taken | 1 | As before |

Clue cards:

| ID | Card | Text on the card | Reliability |
| --- | --- | --- | --- |
| A23 | Granger Heights neighbour | The car sat outside the house where two college girls rent a room for about 20 minutes before the trooper came | Medium |
| A24 | DMV list | Tan Ardent Comets in the valley: Adrian Vale (HV 4471), Leon Pratt (HV 2290), Edna Fowler, age 79 (HV 4802). Only Vale and Fowler start with HV 4 | High |
| A25 | Pratt's receipts | Motel and fuel receipts put Leon Pratt in Ridgeport, out of state, from June 28 to July 5 and July 24 to 29. Clears him | High |
| A26 | Adrian's excuses | Ran because he "had a beer". Says he found the handcuffs "at a dump" and the mustache is "for theatre club" | Low |
| A27 | Adrian on Westbrook | "Westbrook? Never been. Nothing out there for me." | High (his own words, recorded) |
| R2 | Pratt's tan car | Leon Pratt drives a tan Comet and travels between all three towns | Red herring |

Interview: Adrian Vale (mood Calm; he smiles a lot and calls Rosa "Detective" every sentence)

1. "Why did you run?" Adrian: "I panicked, Detective. I'd had a beer. I'm a law student, I should know better." (part of A26)
2. "What are the handcuffs for?" Adrian: "Found them at a dump. I thought they were funny. Is that a crime now?" (part of A26)
3. "Have you ever been to Westbrook?" Adrian: "Westbrook? Never been. Nothing out there for me." (A27)
4. Present A22 (mustache): "Theatre club, Detective." Mood to Nervous for the first time.
5. Present A13 (Clara's cuff): Greer's voice from the door: "My client is done answering questions." Interview ends.

Interview: Leon Pratt (mood Calm, very talkative)

1. "Where were you in early July?" Pratt: "Ridgeport! Vacuum cleaner convention. I've got the receipts, I keep everything for taxes." (A25)
2. "You drive a tan Comet?" Pratt: "Best car I ever owned. Half the valley drives one." (R2)

Day end: Adrian walks out at noon. "Tomorrow: Carrow PD calls you back."

### Day 4: Thursday, August 14, 1975

Briefing (Merrick): "Vale's lawyer called me at home. Says we're harassing a future colleague. You'd better have something." From today the "Go to Court" button unlocks.

| Action | Cost | Gives |
| --- | --- | --- |
| Phone call: Det. Walt Ostrow, Carrow PD | 1 | A28, Tip list mini-game |
| Interview Megan Hart (needs A28) | 1 | A29, A30 |
| Records: credit card receipts (needs A16 or A27) | 1 | A31 |
| Search Adrian's apartment (needs a warrant: D4 from Walt's call, plus D2 or D3) | 1 | A32 |
| Any earlier action not taken | 1 | As before |

Clue cards:

| ID | Card | Text on the card | Reliability |
| --- | --- | --- | --- |
| A28 | Carrow tip | In June, Megan Hart called Carrow PD: the newspaper sketch "looks like my ex, Adrian Vale". Filed, never followed up | Medium |
| A29 | Megan's closet memory | Adrian kept an arm sling and plaster bandages in his closet, though he never broke anything | Medium |
| A30 | Megan on his nights | He often went out driving late and came back "wired". He told her he "liked to drive to clear his head" | Medium |
| A31 | Comet Oil receipt | Comet Oil, Westbrook, July 2, 7:40 pm, $4.10, signed "A. Vale" with his card | High |
| A32 | Bill of sale | On his desk: "Sold to Kyle Benson, 1971 Comet, $400, Aug 14." Cleaning supplies in a bucket by the door | High |

Interview: Megan Hart (mood Guarded, then Relieved)

1. "Why did you call Carrow police in June?" Megan: "The sketch. The hair, the smile. I told myself I was being crazy." (confirms A28)
2. "Did Adrian ever wear a sling?" Megan: "Never needed one. But he kept one in the closet with plaster bandages. I asked once. He laughed." (A29)
3. "What did he do at night?" (A30)

Mini-game: Tip list cross check. Three typed lists slide in (Maple Ridge 12 names, Carrow 15, Westbrook 9). The player circles names that appear on more than one list. On the lists: "Adrian Vale" (Maple Ridge, from Doyle's tip and the DMV list), "A. Vale, law student" (Carrow, from Megan), "Leon Pratt, salesman" (Carrow and Westbrook), and "Adam Vail, 52, plumber" (Westbrook). Correct: Adrian Vale and A. Vale are the same person; Pratt appears twice but is cleared by A25; Adam Vail is a different man (spelling and age). Success gives D4 "Adrian is on two towns' tip lists".

Deduction available: D5 "Adrian lied about never going to Westbrook" (link A27 with A31).

Day end: "Tomorrow: find that car before the new owner washes it again."

## Day 5 and Day 6

Days 5 and 6 turn suspicion into proof: the sold car, a lineup and the lab, then court on the afternoon of Day 6.

### Day 5: Friday, August 15, 1975

Briefing (Merrick): "Judge signed a warrant for that car. And the Moss girl says she'll look at a lineup. Don't waste her."

| Action | Cost | Gives |
| --- | --- | --- |
| Visit Benson driveway (seize the car) | 1 | A33, unlocks hair test |
| Run a lineup with Clara | 1 | A34 (quality depends on the mini-game) |
| Lab: microscope hair compare (needs A33) | 2 | A35 |
| Lab: key fit test (needs A13 and A21) | 1 | A36 |
| Lab: bite overlay on the apple core (needs A02) | 2 | A37 |
| Interview Adrian again (needs A31) | 1 | A38 |

Clue cards:

| ID | Card | Text on the card | Reliability |
| --- | --- | --- | --- |
| A33 | The cleaned car | Kyle Benson, 17: "It was spotless when I got it. Smelled like bleach." Vacuumed, but the seat rails still hold a few hairs | Medium |
| A34 | Lineup ID | Fair lineup: Clara picks No. 4, Adrian, "right away, no doubt". Biased lineup: she picks him, but the report notes she was told "we caught him" | Medium (fair) or Low (biased) |
| A35 | Hair compare | A dark brown hair from the seat rail matches June Alvarez's hairbrush on colour, medulla and scale pattern. Microscope only, no DNA in 1975 | Medium |
| A36 | Key fit | The small brass key from Adrian's key ring opens the cuff cut off Clara's wrist | Medium (many Kessler cuffs share a key) |
| A37 | Bite overlay | Dr. Victor Sandoval compares the apple core with Adrian's dental moulds and declares "a certain match, 12 points" | Low |
| A38 | Changed story | Shown the receipt, Adrian: "Fine, I might have driven through Westbrook. Is buying gas a crime, Detective?" | Medium |

Interview: Adrian Vale, second time (only with A31; Greer sits beside him)

1. Present A31 (receipt): gives A38. Mood to Nervous.
2. "Where were you on July 26?" Greer: "Don't answer that." No card.

Deductions available: D6 "The cuff key from Adrian's car opens Clara's cuff" (link A36 with A13). D7 "June's hair was in Adrian's car" (link A35 with A07 or A15).

Day end: Merrick: "The DA says it's tomorrow or never. Court at 2 p.m."

### Day 6: Saturday, August 16, 1975

Briefing (Merrick): "Last morning, Lin. Whatever you're missing, find it before two."

The player has 4 AP for any action not yet taken, then court starts automatically at the end of the day (or earlier if they press Go to Court).

Charges at trial: (1) aggravated kidnapping of Clara Moss, (2) abduction of June Alvarez. Charge 2 needs proof that Adrian was in Westbrook that night and that June was in his car.

## Detective Team version of Case A

The team plays the same 6 days and the same content on one phone; what changes is who does each action and how information is shared.

| Players | Roles |
| --- | --- |
| 2 | Lead Detective + Records Analyst, Forensic Scientist + Interviewer |
| 3 | Lead Detective + Records Analyst, Forensic Scientist, Interviewer |
| 4 | Lead Detective, Forensic Scientist, Records Analyst, Interviewer |
| 5 | The 4 above plus a Deputy |

| Role | Does |
| --- | --- |
| Lead Detective | Visits places, makes the accusation |
| Forensic Scientist | Every lab test: microscope, key fit, bite overlay |
| Records Analyst | Records and phone calls: files, shift log, DMV, receipts, Walt Ostrow's tip list |
| Interviewer | Every interview and the lineup |
| Deputy | Out-of-town places: Carrow, Westbrook, Halden Mall, Granger Heights, Benson driveway |

How a team day runs:

1. Morning meeting: the briefing, any pressure event, and a list of what each player can do today. An optional 2 minute timer. "Lock in the plan" opens the map; the meeting can be reopened from the map at any time.
2. The map groups actions by player. Tapping one shows a hand-off screen: "For Kevin only". Only that player plays the scene.
3. When they leave, the debrief screen appears. Their new cards stay face down on the Board until they read them (tap to reveal, tap to hide), explain them out loud and press "has briefed the team".
4. The Notebook has a Team tab with every player's roles, what they can still do today and how many cards they found.

Pressure events:

| Day | Event | Choice A | Choice B |
| --- | --- | --- | --- |
| 2 | The Halden Herald names the groundskeeper. Merrick wants Doyle brought in for the cameras | Do it: −1 AP today and −10 Integrity at the verdict | Refuse and keep working quietly |
| 4 | The chief demands an arrest by tonight | Agree: court starts at the end of Day 4 | Push back: −1 AP today |

Court testimony: after the objections, one question per player about their own field, answered alone. A correct answer adds +5 Strength.

| Role | Question | Correct answer |
| --- | --- | --- |
| Lead Detective | Why do we know it was not Leon Pratt? | His receipts put him out of state on both July dates |
| Forensic Scientist | Why is the hair comparison weaker than DNA? | It shows the hair is consistent with June, not that it came from her alone |
| Records Analyst | Why does the Comet Oil receipt matter? | It puts him in Westbrook after he said he had never been there |
| Interviewer | How do we know Clara picked Adrian fairly? | The fillers looked alike and she was told the man may or may not be there |
| Deputy | Why was Simon Kerr cleared? | He was working a night shift on July 26 |

The verdict adds a Teamwork score: the share of players whose cards or testimony made it into the case, with each player's contribution listed.

## Mini-game answer keys

Every mini-game in Case A with its exact correct answer, so the developer can code the checks and testers can verify them.

| Mini-game | When | Setup | Correct answer | If wrong |
| --- | --- | --- | --- | --- |
| Sketch builder | Cut for this version | Pick hair, face shape, mustache, eyes from 4 options each | Wavy brown hair, oval face, thin mustache, light eyes. Result: "Police sketch" card used in Megan's interview | Sketch still made, but Megan says "I'm not sure" and A28 needs the phone call instead |
| Car search | Day 3 cutscene | 4 hotspots | No wrong answer; all 4 must be tapped to continue | Not applicable |
| Tip list cross check | Day 4, phone call | 3 lists, 36 names | Circle Adrian Vale (Maple Ridge) and A. Vale (Carrow) as the same person. Pratt can be circled but auto-cleared if A25 is found. Adam Vail is wrong | Circling Adam Vail costs a try; 3 tries, then D4 is given with a penalty |
| Receipt timeline | Optional, not in the prototype (D5 is made on the Board) | Drag 5 events onto a July 2 timeline | 7:40 pm Adrian buys gas in Westbrook; 9:00 pm evening class ends; 9:10 pm June last seen; same day Pratt in Ridgeport; Adrian says he was never in Westbrook. Completing it confirms D5 | Wrong order snaps back |
| Lineup builder | Day 5 | Choose 5 fillers from 8 photos and 1 instruction | Fillers: the 5 men with wavy brown hair aged 25 to 30 (not the bald man, the older man or the man with glasses). Instruction: "The person may or may not be here." Run by an officer who does not know the suspect | Any unfair choice makes A34 Low and gives Greer a strong objection |
| Microscope compare | Day 5, lab | Seat rail hair vs Ref A (June's hairbrush), Ref B (Clara), Ref C (Kyle's girlfriend) | Ref A matches on all 3 features (dark brown, fragmented medulla, imbricate scales) | Wrong pick: "Inconclusive", A35 not gained; can retry for 1 more AP |
| Key fit | Day 5, lab | 5 keys: 3 from Adrian's ring, 2 keys for other cuff brands | Small brass key No. 2 from Adrian's ring | Each wrong key just fails to turn |
| Bite overlay | Day 5, lab | Overlay on apple core photo | Any answer is accepted; Dr. Sandoval always declares a match. This is the teaching trap | Not applicable |

## Court and endings

The trial, State of Halden v. Adrian Vale, is won with a case built on the survivor, the key, the receipt and the hair; the apple core expert can win it faster but costs integrity.

Best evidence sets:

| Result | Cards |
| --- | --- |
| Ideal (both charges, high integrity) | A34 fair lineup, A36 key fit, A31 receipt, A35 hair |
| Also wins both charges | A11 or A12 instead of A34, or A38 instead of A31 |
| Kidnapping only | Any 2 of A34, A36, A13, A11 with no Westbrook proof |

Card values for Case Strength: High 25, Medium 15, Low 8. Each objection answered well adds 5. Accepting the expert adds 15. Capped at 100. A verdict of guilty needs total Strength of 60 or more. Charge 1 (Clara) is proven with at least 2 of A34, A36, A13, A11 or A12. Charge 2 (June) is proven only with Westbrook proof (A31 or A38) plus the car link (A35).

Scientific Integrity starts at 100: minus 20 for each Low card used, minus 25 for accepting the expert.

Objections (Paul Greer picks the 2 weakest cards presented):

| Card attacked | Greer says | Best reply (+5, card kept) | Weak replies (card drops one level) |
| --- | --- | --- | --- |
| A34 Lineup | "The witness first said he had a mustache, now she picks a clean shaven man." | "She said the mustache looked glued on, and we found a fake mustache in his car." | "She was very sure." / "Witnesses are usually right." |
| A34 biased | "The witness was told the police had caught him." | No good reply; card drops to Low regardless |  |
| A36 Key | "Many Kessler cuffs open with the same key." | "True, but this key was under his seat next to the same model cuffs, in the car Clara described." | "It opened, didn't it?" / "Keys don't lie." |
| A35 Hair | "Hair comparison cannot identify one person." | "Agreed. It shows it is consistent with June, and the receipt puts him in Westbrook that night." | "It's a perfect match." / "Our expert is very experienced." |
| A31 Receipt | "Buying gas is not a crime." | "He told this detective he had never been to Westbrook." | "He was nearby." / "It's suspicious." |
| A20 or A22 | "Rope and garbage bags are in half the cars in Halden." | "They're supporting context, not the main proof." (still Low) |  |

Expert moment: Dr. Sandoval: "I can tell this court with absolute certainty that these are the defendant's teeth." Accept or Decline. On the verdict screen, the apple core card flips to Low with a note: "Bite mark comparison is now considered unreliable. Courts have overturned convictions based on it."

Endings:

| Ending | Condition | What the player sees |
| --- | --- | --- |
| E1 Justice | Guilty on both charges, Integrity 70+ | Adrian is led out. Clara, outside, finally looks up at the sky. Merrick: "Good work, Detective. I mean it." |
| E2 Justice with a shadow | Guilty on both, Integrity under 70 | Same scene, then a newspaper from 2009: "Dentist's testimony questioned in three old cases." Rosa's voice: "We got the right man. I'm not sure we got him the right way." |
| E3 Half the truth | Guilty on kidnapping only | Adrian goes to prison for Clara's kidnapping. The Westbrook file stays open. June's mother leaves a photo on Rosa's desk |
| E4 Not guilty | Strength under 60, or neither charge proven | Adrian smiles at Rosa on his way out. Final card: "Three weeks later, a tan Comet was reported in another state." Retry from Day 5 |
| E5 Wrong suspect | Accused Doyle, Pratt or Kerr | Greer is not even needed: the alibi card (A09, A25 or A17) clears them. Merrick closes the file. Retry from Day 4 |

Ranks (E1 or E2 only): Legend 90+ average of Strength and Integrity with 7 of 7 deductions; Inspector 75+; Detective 60+; Rookie below.

Real Case epilogue (S16): Inspired by the Ted Bundy investigation, 1974 to 1979. Real facts shown: a Utah trooper stopped Bundy's tan VW Beetle in August 1975 and found handcuffs and a crowbar; survivor Carol DaRonch identified him in a lineup; hair in his car linked him to a Colorado case; a bite mark from a forensic dentist was central to his 1979 conviction, and bite mark analysis is now widely discredited. No real victims are depicted in this game.



<!-- ===== TAB: Case B script ===== -->

# Case B script: The Cold File

## Overview, cast and the truth

In March 2024, new analyst Theo Barker has seven days, the last month of his mentor Dana Holt's career, to put one name on two old nicknames using a frozen sample, distant cousins and a family tree.

Cold open (4 panels):

1. 1979: a sticky note in neat handwriting on a file: "Watch the creek paths. R.L."
2. 1986: a coast town at night, a police car outside a quiet house.
3. 2024: a basement archive, boxes labelled "HILLSIDE PROWLER" and "COAST SHADOW" on opposite shelves.
4. Dana Holt drops both boxes on Theo's desk: "Everyone says these are two men. I've said one man for 45 years. I retire in 30 days. Prove me right or prove me wrong."

Cast:

| Character | Role | Personality | Secret or key info |
| --- | --- | --- | --- |
| Theo Barker | Player, 26, Cold Case Unit analyst | Curious, good with data, unsure of himself | None |
| Dana Holt | Mentor, 64 | Dry humour, tired, never gave up | As a rookie in 1979 she worked under Rosa Lin and first suspected the link |
| Rosa Lin | Retired detective, 82 (from Case A) | Sharp memory, warm | Remembers how the Prowler escaped |
| Gerald Marsh | Culprit, 74, retired security guard | Quiet, ordinary, tends his garden | Halden Mall security 1976 to 1981, Port Selene marina night security from 1982 |
| Frank Marsh | Innocent, 70, Gerald's brother | Blunt, distant from Gerald | Worked on oil rigs overseas 1976 to 1990 |
| Raymond Ellis | Innocent, 72, distant cousin | Friendly retired mechanic | In the army overseas 1977 to 1983 |
| Victor Hale | Innocent, 75, distant cousin | Defensive, old burglary record | In state prison 1983 to 1987 |
| Dennis Ward | Innocent, 70, 1980s tip line suspect | Bitter, his life was damaged by suspicion | His DNA was never tested back then |
| Helen Cho | Survivor, 66, attacked by the Prowler in 1979 | Composed, precise | Remembers the phone calls and the flashlight |
| Linda Marsh | Gerald's ex-wife, 72 | Careful, guilty feeling | He went "jogging" at night for years |
| Mei Tan | Volunteer genetic genealogist | Fast talker, loves family trees | Explains how KinLink works and its rules |
| DA Ana Reyes | Prosecutor | Practical, kind to victims | Offers the plea deal decision |

The truth (hidden from the player):

| Date | Event |
| --- | --- |
| 1950 | Gerald Marsh born in Carrow |
| 1976 to 1981 | Gerald works night security at Halden Mall; fired in 1981 for stealing tools |
| 1978 to 1981 | As the "Hillside Prowler" he commits 31 break-ins and attacks in Maple Ridge and Carrow. Signature: hang-up phone calls days before, enters by the back sliding door, flashlight in the eyes, takes a small keepsake, escapes along creek paths |
| 1982 | Moves south to Port Selene with Linda, takes a night job at the marina |
| 1982 to 1988 | As the "Coast Shadow" he kills 9 people in Port Selene and Bayview, with the same signature |
| 1984 | After the Hayes case, coroner Dr. Ruth Okafor freezes a duplicate evidence kit at minus 80°C |
| 1988 | A back injury ends his night outings. Linda divorces him in 1989 |
| 2024 | Lives alone on Oak Hollow Lane, Bayview |

Deductions to find (8): D1 Same signature north and south. D2 Same DNA in both regions. D3 Dennis Ward is cleared. D4 The 1984 duplicate kit is usable. D5 The matches share one couple of ancestors, Josiah and Mary Marsh. D6 Only Gerald fits the time and place. D7 Discarded DNA matches Gerald. D8 Gerald's jobs follow the crimes.

## Day 1 to Day 3

The first three days prove Dana right: one offender, one DNA profile, an old suspect cleared, and the last usable sample found in a coroner's freezer.

### Day 1: Monday, March 4, 2024

Briefing (Dana): "Two boxes, two nicknames, one theory. Read everything. Trust nothing that isn't written down."

| Action | Cost | Gives |
| --- | --- | --- |
| Visit the Bureau Archive | 1 | B01, B02, Rosa's sticky notes |
| Interview Dana Holt | 1 | B03 |
| Visit Helen Cho (Maple Ridge) | 1 | B04 |
| Records: 1980s tip line files | 1 | R1 |

Clue cards:

| ID | Card | Text on the card | Reliability |
| --- | --- | --- | --- |
| B01 | Prowler files | 31 cases, Maple Ridge and Carrow, 1978 to 1981. Hang-up calls before, back sliding door, flashlight, small keepsake taken, escape along creeks | Medium |
| B02 | Shadow files | 9 killings, Port Selene and Bayview, 1982 to 1988. Back sliding door, flashlight, keepsakes missing, footprints toward drainage canals | Medium |
| B03 | Dana's 1982 memo | Dana's rookie memo to Rosa Lin: "Prowler stopped in the north the same year the Shadow started in the south." Stamped "No action" | Medium |
| B04 | Helen's memory | Three hang-up calls in the week before. A flashlight in her eyes. He whispered, his voice was calm. Afterwards her grandmother's ring was gone | Medium |
| R1 | Dennis Ward tip | 1985 anonymous tip: Dennis Ward, then 31, lived near two Shadow scenes and "had a temper". Questioned twice, never charged | Red herring |

Rosa's sticky notes (free hints on the Prowler files, open any time): "Watch the creek paths." / "He knows when the patrol cars change shift." / "Ask who works nights."

Interview: Dana Holt (mood Calm)

1. "Why do you think it's one man?" Dana: "Same door, same flashlight, same little trophies. Different counties never compared notes." (B03)
2. "Why did nobody listen?" Dana: "I was 22 and a woman. Rosa listened. Rosa got outvoted."

Mini-game: Pattern sort (free once B01 and B02 are on the Board). 10 behaviour cards; the player sorts each into North only, South only, or Both. Correct Both: hang-up calls, back sliding door, flashlight in eyes, keepsake taken, escape route by water (creek or canal). Distractors: daytime entry, forced front door, car seen at scene, stolen cash, dog attacked. Success gives D1 "Same signature north and south".

Day end: Dana: "Patterns convince detectives. DNA convinces juries. Lab tomorrow."

### Day 2: Tuesday, March 5, 2024

Briefing (Dana): "The state lab owes me a favour from 1998. Use it wisely."

| Action | Cost | Gives |
| --- | --- | --- |
| Lab: compare north and south DNA profiles | 2 | B05 |
| Lab: test Dennis Ward's old sample | 1 | B06 |
| Records: criminal DNA database search (needs B05) | 1 | B07 |
| Interview Dennis Ward | 1 | B08 |

Clue cards:

| ID | Card | Text on the card | Reliability |
| --- | --- | --- | --- |
| B05 | North and south match | The DNA profile from a 1980 Prowler case and a 1986 Shadow case match at all 8 markers | High |
| B06 | Ward excluded | Dennis Ward's 1985 blood sample differs at 5 of 8 markers. He is not the offender | High |
| B07 | Database: no hit | The offender's profile is not in the state or national criminal DNA database | High (as a negative result) |
| B08 | Ward's story | "You people knocked on my door twice in 1985. I lost my job. My neighbours called me a monster for 40 years." | Context |

Interview: Dennis Ward (mood Hostile)

1. "Mr. Ward, we're re-testing old samples." Ward: "Forty years too late."
2. Present B06: Ward goes quiet. "Then write it down. Write that it wasn't me." Mood to Calm. Gives the option to send him an official letter (free, +5 Integrity).

Mini-game: DNA marker compare (inside the lab action). Deductions: D2 "Same DNA in both regions" from B05; D3 "Dennis Ward is cleared" from B06.

Day end: Dana: "One man, no name. The database can't help us. We need family, not criminals."

### Day 3: Wednesday, March 6, 2024

Briefing (Dana): "Genealogy sites need a different kind of DNA file, and most of our old samples are used up. Somebody, somewhere, must have saved a spare."

| Action | Cost | Gives |
| --- | --- | --- |
| Visit Port Selene Coroner (evidence freezer) | 1 | B09 |
| Interview Mei Tan, genealogist | 1 | B10 |
| Lab: build a genealogy DNA file (needs B09) | 2 | B11 |

Clue cards:

| ID | Card | Text on the card | Reliability |
| --- | --- | --- | --- |
| B09 | The 1984 spare kit | Box 84-117, Hayes case. Label in Dr. Okafor's handwriting: "Duplicate. Do not use until science catches up." Seal intact, stored at minus 80°C | High |
| B10 | How KinLink works | Mei: "People upload their DNA to find cousins. KinLink's rules say profiles can be used to identify remains and violent offenders. Most users never read that part." | Context (ethics) |
| B11 | Genealogy file ready | The lab reads about 600,000 markers from the 1984 kit, enough to upload | High |

Interview: Mei Tan (mood Calm, excited)

1. "How can a cousin lead to a suspect?" Mei: "Everyone shares DNA with relatives. Find the cousins, build their family trees back to a shared ancestor, then build forward until you hit someone who fits."
2. "Do users know police can search?" (B10)

Mini-game: Evidence freezer. A freezer drawer with 6 boxes; the player reads labels and picks the usable one. Correct: Box 84-117 (duplicate, sealed, minus 80°C). Wrong: boxes marked "used for 2003 test", "thawed 1999 power cut", "label missing", "contaminated", "sample consumed". Success gives D4 "The 1984 duplicate kit is usable".

Day end: Dana: "Okafor retired in 2001. I'm sending her flowers."

## Day 4 and Day 5

Days 4 and 5 are the genealogy heart of the case: distant cousins lead back to an 1850s farming couple, then forward to four living men, and records rule out three.

### Day 4: Thursday, March 7, 2024

Briefing (Dana): "Upload it. Then we find out if our man has cousins who like family history."

| Action | Cost | Gives |
| --- | --- | --- |
| Records: upload to KinLink (needs B11) | 1 | B12, relationship mini-game |
| Records: census, birth, marriage and obituary archives | 1 | B13 |
| Family tree builder (needs B12 and B13) | 1 | D5 |
| Interview Mei Tan again (optional help) | 1 | Hint: fills 3 tree slots for you |

Clue cards:

| ID | Card | Text on the card | Reliability |
| --- | --- | --- | --- |
| B12 | KinLink matches | No close relatives. Karen Whitlow 142 cM, Owen Bright 88 cM, Lucy Fenn 61 cM, Sam Ruiz 9 cM | Medium (a lead, not proof) |
| B13 | Record cards | 31 record cards: births, marriages, obituaries and census entries from 1852 to 2010 for the Marsh, Ellis, Hale and Whitlow families | High |

Mini-game: Relationship estimate. For each match, the player drags it to a relationship band using the shared DNA chart: 200 to 400 cM second cousin, 75 to 200 third cousin, 20 to 75 fourth cousin, under 20 too distant to use. Correct: Karen third cousin, Owen third cousin, Lucy fourth cousin, Sam too distant (discard).

Mini-game: Family tree builder. Top row: Josiah and Mary Marsh, married 1852. Four children slots. The player drags record cards into slots to connect each match back to Josiah and Mary, then fills down to living people. Completed tree (answer key in the next section). Success gives D5 "The matches share Josiah and Mary Marsh".

Day end: Dana, looking at the finished tree on the wall: "Two hundred people. One of them is him."

### Day 5: Friday, March 8, 2024

Briefing (Dana): "Filter first. Then make sure. We don't knock on a door unless we're ready to be wrong out loud."

Free first step, Filter board: the player sets filters on the tree's living people. Correct filters: male; born 1945 to 1956; lived in Halden Valley. Result: four candidates, B14.

| Action | Cost | Gives |
| --- | --- | --- |
| Records: employment and address history for the 4 candidates | 1 | B15, B16, B17, B18 |
| Visit Rosa Lin at Riverside Care Home | 1 | B19 |
| Interview Linda Marsh (needs B14) | 1 | B20 |
| Interview Frank Marsh by video call (needs B14) | 1 | B21 |

Clue cards:

| ID | Card | Text on the card | Reliability |
| --- | --- | --- | --- |
| B14 | Four candidates | Gerald Marsh (b. 1950), Frank Marsh (b. 1954), Raymond Ellis (b. 1952), Victor Hale (b. 1949) | Medium |
| B15 | Gerald's work history | Night security, Halden Mall, 1976 to 1981 (fired for theft). Night security, Port Selene Marina, 1982 to 1995. Moved south in 1982 | High |
| B16 | Frank's history | Offshore oil rigs, North Sea and Gulf, 1976 to 1990. Passport stamps confirm | High |
| B17 | Raymond's history | Army, stationed overseas, 1977 to 1983 | High |
| B18 | Victor's history | State prison, 1983 to 1987 (burglary) | High |
| B19 | Rosa's memory | Rosa: "The Prowler always got away along the creek behind Halden Mall. I always thought it was someone who knew those back lots at night. A cleaner. A guard." | Medium |
| B20 | Linda's statement | "He went jogging at night, for years, even in the rain. In 1982 he wanted a 'fresh start' down south. After his back injury in 1988, he never went out again." | Medium |
| B21 | Frank on Gerald | "We haven't talked since Mum's funeral. He had a temper you couldn't see coming. Quiet, then gone." | Low |

Interview: Linda Marsh (mood Guarded, becomes Nervous)

1. "Why did you move south in 1982?" (B20, first part)
2. "What did Gerald do at night?" (B20, jogging)
3. Present B02 (Shadow files): Linda reads the dates, then puts the paper down. "He stopped going out in 1988. That's when these stop." Mood Nervous.

Visit: Rosa Lin (mood Calm; she recognises Theo's badge and smiles). If the player saw her sticky notes on Day 1, an extra line: "Dana still keeps my notes? Good girl." (B19)

Deductions available: D6 "Only Gerald fits the time and place" (link B14 with B16, B17, B18). D8 "Gerald's jobs follow the crimes" (link B15 with B01 and B02, or with B19).

Day end: Dana: "It's him on paper. Paper isn't enough. Get me his DNA, and get it legally."

## Day 6 and Day 7

Day 6 is the stakeout, where the player must get Gerald's DNA from things he threw away without breaking the law; Day 7 is the arrest, the plea decision and Dana's last day.

### Day 6: Saturday, March 9, 2024

Briefing (Dana): "Surveillance says he shops at CraftHaven every Saturday at ten, and his trash goes out tonight. Anything he leaves in public or puts out on the curb, he's given up. Anything inside his house needs a warrant we can't get yet."

| Action | Cost | Gives |
| --- | --- | --- |
| Stakeout: CraftHaven parking lot (swab his car door handle) | 1 | B22 |
| Stakeout: Oak Hollow Lane, trash at the curb after 8 pm | 1 | B23 |
| Enter Gerald's house while he is out (illegal) | 1 | B24, flags the case |
| Lab: compare the discarded DNA (needs B22, B23 or B24) | 2 | B25 |

Clue cards:

| ID | Card | Text on the card | Reliability |
| --- | --- | --- | --- |
| B22 | Door handle swab | Mixture of at least 3 people. The offender cannot be excluded, but the result is not clean enough for an arrest | Medium |
| B23 | Trash tissue | One tissue from the bin at the curb gives a clean single profile | High |
| B24 | Toothbrush from inside the house | Clean profile, but taken without a warrant | Illegal (will be thrown out) |
| B25 | The match | The discarded sample matches the 1984 kit at all markers. Chance of a random match: less than 1 in a trillion | High |

Stakeout mini-game: a top-down street view with a timer. At CraftHaven, wait for Gerald to go inside, then reach his car without being seen by him or shoppers (tap to move between cover points). On Oak Hollow Lane, wait until the bin is at the curb and his porch light goes off, then collect. Getting spotted delays the action to the next window but costs no AP.

If the player picks the illegal entry, Dana stops them first: "Theo. If you go in there, everything we found walks out the door with him." The player can still confirm.

Deduction available: D7 "Discarded DNA matches Gerald" (B25 from B23; from B22 alone the lab says "cannot confirm"; from B24 it is marked tainted).

Day end: Dana, quietly: "Forty-five years." She sits down for the first time all week.

### Day 7: Monday, March 11, 2024

Cutscene (if D7 is found legally): dawn on Oak Hollow Lane. Officers knock. Gerald opens the door in a cardigan, looks past them at Dana, and says only: "Took you long enough."

Briefing (Dana): "He's in an interview room. The DA wants to see you at noon. And Theo, it's my last month. Make this one clean."

| Action | Cost | Gives |
| --- | --- | --- |
| Interview Gerald Marsh | 1 | B26 |
| Tell Helen Cho in person | 1 | B27 |
| Meeting with DA Ana Reyes (plea decision) | Free | Court screen |

Interview: Gerald Marsh (mood Calm, flat)

1. "Do you know why you're here?" Gerald: "You found something. I'm old, not stupid."
2. Present B15 (work history): "Night work suited me. Nobody looks at the guard." (B26)
3. Present B25 (DNA match): long silence. "I want a lawyer now." Interview ends.

Clue cards:

| ID | Card | Text on the card | Reliability |
| --- | --- | --- | --- |
| B26 | Gerald's words | "Night work suited me. Nobody looks at the guard." | Medium |
| B27 | Helen's reaction | Helen: "For 45 years I checked the back door twice every night. Tonight I'll check it once." Used in the victim statements screen | Context |

## Mini-game answer keys

Exact answers for every Case B mini-game, including the full DNA marker table and the complete family tree.

DNA marker compare (Day 2). Values are fictional but in the real format (two numbers per marker):

| Marker | North 1980 sample | South 1986 sample | Dennis Ward 1985 |
| --- | --- | --- | --- |
| D3S1358 | 15, 17 | 15, 17 | 15, 16 |
| vWA | 16, 18 | 16, 18 | 16, 18 |
| FGA | 21, 24 | 21, 24 | 22, 24 |
| D8S1179 | 13, 14 | 13, 14 | 12, 14 |
| D21S11 | 29, 30 | 29, 30 | 29, 30 |
| D18S51 | 14, 17 | 14, 17 | 13, 17 |
| D5S818 | 11, 12 | 11, 12 | 11, 13 |
| D13S317 | 9, 11 | 9, 11 | 9, 11 |

Correct: North vs South match on all 8 (D2). Ward differs on 5 (D3S1358, FGA, D8S1179, D18S51, D5S818), so he is excluded (D3). Teaching note on screen: sharing some markers is normal; one clear mismatch is enough to exclude.

Family tree builder (Day 4). Complete answer:

```
Josiah Marsh + Mary Marsh (married 1852)
|
+-- Thomas Marsh (1854) -> Albert Marsh (1882) -> Ruth Marsh Whitlow (1910)
|     -> Daniel Whitlow (1935) -> Karen Whitlow (1962)  [MATCH 142 cM]
|
+-- Eliza Marsh Ellis (1855) -> George Ellis (1884)
|     -> Arthur Ellis (1922) -> RAYMOND ELLIS (1952)  [candidate]
|     -> June Ellis Bright (1925) -> Owen Bright (1955)  [MATCH 88 cM]
|
+-- William Marsh (1857) -> Edward Marsh (1890) -> Harold Marsh (1920)
|     -> Joan Marsh (1947, female)
|     -> GERALD MARSH (1950)  [candidate, culprit]
|     -> FRANK MARSH (1954)  [candidate]
|           -> Peter Marsh (1976, too young)
|
+-- Anne Marsh Hale (1860) -> Samuel Hale (1890) -> Leonard Hale (1924)
      -> Walter Hale (1928 to 2001, deceased; Leonard's brother)
      -> VICTOR HALE (1949)  [candidate]
      -> Marion Hale Fenn (1951) -> Lucy Fenn (1980)  [MATCH 61 cM]
```

The drawer holds 31 record cards: the 27 people above plus 4 decoys (a Josiah Marsh born 1890 in another state, a misspelled "Gerold Marsch" census entry, a Whitlow family with no Marsh link, and a duplicate obituary). Decoys do not fit any slot.

Other mini-games:

| Mini-game | Correct answer | If wrong |
| --- | --- | --- |
| Pattern sort (Day 1) | Both: hang-up calls, back sliding door, flashlight in eyes, keepsake taken, escape by water. Distractors go to North only or South only, or are not in either file | 3 tries, then shown with a penalty |
| Evidence freezer (Day 3) | Box 84-117 | Picking a used or thawed box: "Lab rejects sample", costs 1 AP to re-pick |
| Relationship estimate (Day 4) | Karen and Owen third cousin, Lucy fourth cousin, Sam too distant | Snaps back to the list |
| Filter board (Day 5) | Male, born 1945 to 1956, lived in Halden Valley. Shows Gerald, Frank, Raymond, Victor | Too wide a filter shows 9 people; too narrow shows 0 and a hint |
| Stakeout (Day 6) | Legal route: B23 trash tissue (B22 door swab supports). Illegal route: B24 | Getting spotted moves the action to the next time window |

## Plea decision, ending and scoring

There is no full trial: the player arrests the right man legally, then decides whether to recommend a plea deal, hears the victims, and votes on the privacy question before Dana's last scene.

Arrest rules (checked on Day 7 morning):

| Situation | Result |
| --- | --- |
| D7 from B23 (legal, clean) | Arrest cutscene plays, Day 7 continues |
| Only B22 (mixed swab) | Judge refuses the arrest warrant; the player can use remaining Day 7 AP on nothing useful; ending E5 |
| D7 from B24 (illegal entry) | Arrest happens, but at the plea meeting Gerald's lawyer moves to suppress the evidence; ending E3 |
| The player accuses Frank, Raymond, Victor or Dennis via Go to Court | Ending E4 |

Plea meeting with DA Ana Reyes (S14 court screen, Case B version):

1. Ana: "His lawyer called at 9. He'll plead guilty to all 9 killings and admit the 31 Prowler attacks, which are too old to charge, in exchange for life without parole. No trial."
2. Ana lists the facts: the youngest survivor is 62, the oldest witness is 91, a trial would take two to three years, and Halden has a moratorium on executions.
3. The player chooses: Recommend the plea, or Push for a full trial.
4. Evidence check: the player picks the 4 cards the DA should list in the plea statement. Best set: B25 (DNA match), B05 (north and south match), B15 (work history), B20 (Linda's statement). Weak cards like B21 or B26 lower Case Strength.

Victim statements screen: a quiet courtroom illustration, statements appear one at a time as text, no faces shown.

1. Helen Cho: "For 45 years I checked the back door twice every night. Tonight I'll check it once." (only if B27 was found; otherwise a shorter line)
2. Michael Hayes, son of the 1984 victims: "I was nine. I'm forty-nine. Someone finally said their names in a courtroom."
3. A Prowler survivor, anonymous: "You took a ring from my house. You don't get to take the rest of my life."

The ethics vote (after the verdict, before credits): "KinLink users found out police searched their DNA. Many deleted their profiles. Should police be allowed to search public DNA sites?" Options: Yes, for violent crimes only / Only if users opt in / Never. The game shows the player's vote and the local tally (or online tally if available), with one line on each side of the argument.

Endings:

| Ending | Condition | What the player sees |
| --- | --- | --- |
| E1 Closure | Legal D7, plea recommended | Gerald sentenced to life without parole that week. Final scene: Dana's retirement day. She places the Cold File next to Rosa's 1975 box in the archive and switches off the light |
| E2 The long road | Legal D7, full trial chosen | Two years later: guilty on all counts. A caption notes two survivors died before the verdict. Dana watches from the public gallery, retired |
| E3 Thrown out | Used the illegal sample | The judge suppresses the DNA. Gerald goes home. Dana: "We had him, Theo." Retry from Day 6 |
| E4 Wrong man | Accused anyone but Gerald | A public apology. Dennis Ward's name in the paper again. Retry from Day 5 |
| E5 Not enough | No clean DNA by Day 7 | Dana retires with the file still open. Last shot: the boxes back on the shelf. Retry from Day 6 |

Scoring: Case Strength from the 4 plea cards (High 25, Medium 15, Low 8) plus 5 for each deduction found beyond D7 (max 100). Integrity starts at 100: minus 40 for attempting illegal entry, minus 10 for each wrong mini-game answer shown, plus 5 for sending Dennis Ward his letter. Ranks as in Case A, with 8 of 8 deductions needed for Legend.

Real Case epilogue (S16): Inspired by the Golden State Killer investigation, 1974 to 2020. Real facts shown: DNA linked the East Area Rapist and the Original Night Stalker in 2001; a duplicate evidence kit frozen by a Ventura County pathologist in 1980 provided the sample; investigators traced distant cousins on genealogy sites back to ancestors from the early 1800s; in April 2018 officers collected DNA from Joseph DeAngelo's car door handle and from a tissue in his trash; he pleaded guilty in 2020 and was sentenced to life without parole; GEDmatch changed its rules to opt in after privacy complaints in 2019. No real victims are depicted in this game.



<!-- ===== TAB: Case template ===== -->

# Case template

Every case is the same set of slots filled with new story: write Case B by going through this tab top to bottom, using Case A as the worked example. The game code does not change; only the case data file does.

## Writing order

Write the truth first and the clues last; clues that come before the truth never add up.

1. The truth: what really happened, as a dated timeline, including where the culprit slipped up. Players never see this.
2. The culprit and 3 innocent suspects. Each innocent needs one card that makes him look guilty and one card that clears him.
3. The deductions: 7 facts the player must prove. Decide which 2 cards make each one, and what each unlocks (a warrant, a charge, a new place).
4. The charges in court and which deductions or cards prove each.
5. The days: spread the clues so each day opens 2 to 5 new actions and ends with a teaser for tomorrow. Gate the big reveals behind requirements (a warrant, a lab result).
6. The places, interviews and records that give each card.
7. Mini-games (2 to 4 per case), each with one clear correct answer.
8. Court: objections for the cards most likely to be used, endings, the real case facts.
9. Team version: which role does each action, 2 pressure events, one testimony question per role.

## Slots every case needs

Case A sizes are a good target: about 40 cards, 7 deductions, 22 people and 6 days.

| Slot | Amount | Rules | Case A example |
| --- | --- | --- | --- |
| Case basics | 1 | Title, case number, year, setting, player character, boss or mentor, tone | The Charming Stranger, 75-031, Halden Valley 1975, Rosa Lin, Sheriff Merrick |
| Cold open | 3 or 4 panels | Mood only, no violence, one line each | Library at night, three clippings, a tan car, Merrick's deadline |
| Victims | 1 to 3 | Name, age, where and when last seen. Never shown, only in files | Ellen, Nora, June |
| Culprit | 1 | Ordinary on the surface, 2 or 3 habits that become clues | Adrian Vale: sling trick, fake mustache, tan Comet |
| Innocent suspects | 3 | Each: why he looks guilty (one card) and his alibi (one card) | Doyle, Pratt, Kerr |
| Witnesses and helpers | 8 to 12 | Each gives 1 or 2 cards and has a one-line description for the Notebook | Tom Reyes, Ben Sato, Megan Hart, Walt Ostrow |
| Truth timeline | 6 to 10 rows | Dated, hidden from the player | Jan move to Maple Ridge ... Aug 14 car sold |
| Days | 5 to 7 | Briefing (2 or 3 sentences), new actions, teaser line | Day 3 opens with the 3 a.m. traffic stop |
| Actions | 20 to 25 | Day opened, cost, type, requirement, reason when locked, which role in team mode | "Search Adrian's apartment", Day 4, 1 AP, needs warrant |
| Places | 6 to 8 | Scene type, 2 to 4 hotspots, each with text and maybe a card | Library: desk, bike rack, noticeboard, window |
| Interviews | 7 to 9 | Portrait, opening line, 2 or 3 questions, locked questions, present-evidence replies | Clara: sling question locked until a sling clue |
| Cards | 35 to 45 | ID, title, one or two sentence text, reliability; R-cards for red herrings | A31 Comet Oil receipt, High |
| Deductions | 7 | Name, hint, valid card pairs, what it unlocks | D5 Adrian lied about Westbrook |
| Gates | 1 or 2 | A big action behind deductions, with its own screen | Apartment warrant: D4 plus D2 or D3 |
| Mini-games | 2 to 4 | One correct answer, what happens if wrong | Key fit, microscope, lineup, tip list |
| Trap | 1 | Evidence that wins faster but is unreliable, revealed after the verdict | Dr. Sandoval's bite overlay |
| Charges | 1 or 2 | Which cards prove each | Charge 1 Clara, charge 2 June |
| Objections | One per likely court card | Defense line, 3 replies, which is correct | "Many Kessler cuffs share one key" |
| Endings | 4 or 5 | Condition, short scene, retry day | Justice, Justice with a shadow, Half the truth, Not guilty, Wrong suspect |
| Notebook | All | Timeline entries and their card, people and their unlock, places | "Jul 26 Clara escapes" unlocks with A11 |
| Case map | 3 to 6 towns | Victim pins, sighting pins and the cards that create them | Yellow pin "tan car" from A08 |
| Team version | 1 set | Role for each action, 2 pressure events, 1 testimony question per role | Day 4: the chief wants an arrest tonight |
| Real case screen | 4 or 5 facts | Sources, plus "no real victims are depicted" | Bundy facts |

## Data shape

The builder turns each case into one data file in this shape, the same one the prototype uses.

```
{
  "cards": { "A31": ["Comet Oil receipt", "Westbrook, July 2, 7:40 pm, signed A. Vale.", "H"] },
  "deductions": [["D5", "Adrian lied about Westbrook", [["A27", "A31"]], "Compare what Adrian said with a receipt.", "Charge 2"]],
  "clears": [["R2", "A25", "pratt", "Leon Pratt is cleared: he was out of state."]],
  "suspects": [["vale", "Adrian Vale", "Law student, 28"]],
  "days": { "3": { "briefing": ["Sheriff Merrick", "..."], "teaser": "Tomorrow: Carrow PD calls you back." } },
  "actions": [{ "k": "apt", "day": 4, "label": "Search Adrian's apartment", "cost": 1, "type": "place", "needs": "warrant", "why": "Needs a warrant", "role": "lead" }],
  "places": { "apt": { "name": "Adrian's apartment", "scene": "room", "spots": [["Desk", "A32", "A bill of sale...", 30, 58]] } },
  "interviews": { "clara": { "name": "Clara Moss", "role": "Survivor, 18", "mood": "Guarded", "open": "...", "questions": [], "present": {} } },
  "objections": { "A36": ["Many Kessler cuffs open with the same key.", ["...", "...", "..."], 1] },
  "people": [["Investigators", [["Rosa Lin", "You", "always"]]]],
  "endings": [], "pressure": {}, "testimony": {}, "realCase": []
}
```

## Checks before handing a case to the builder

- [ ] Every deduction's cards can all be found before the day they are needed
- [ ] Every locked action has a reason the player can act on, and the gate never names exact cards
- [ ] The culprit can be convicted on every route that finds the key cards, not only one
- [ ] Each innocent suspect can be cleared, and the culprit cannot
- [ ] A solo player can reach a guilty verdict with 4 AP a day without doing every action
- [ ] A team of 4 (5 AP) can do the same, and each role has something to do most days
- [ ] No card text names a real victim; no violence is described
- [ ] Every person who gives a card appears in the People list with an unlock
- [ ] One teammate who did not write the case plays it cold and finishes it



<!-- ===== TAB: UI asset list ===== -->

# UI asset list

Case A needs about 75 pieces of art and UI, and building them as reusable parts instead of one-off pictures cuts that roughly in half. Make the P1 items first: they are enough for a full demo of Case A; P2 polishes it, P3 is only if time is left.

Four rules save the most time:

1. Scenes are templates plus props: one parking lot at night serves Carrow, Halden Mall, Granger Heights and the Benson driveway with different props on top.
2. Evidence cards use about 12 category icons, not 40 drawings.
3. Portraits are one face system (head, hair, skin, shirt, extras) built once in Figma as components, so every new character is a swap, not a new drawing. The lineup reuses it too.
4. Victims are never drawn. They appear as a closed case folder with their name.

## Portraits

19 portraits for Case A, 9 of them with a second mood for interviews; all built from one face system.

| Character | Group | Moods needed | Used on | Priority |
| --- | --- | --- | --- | --- |
| Rosa Lin | Investigator, player | Calm | Notebook, intro, Case B (older) | P1 |
| Sheriff Dale Merrick | Investigator | Calm, annoyed | Briefings | P1 |
| Trooper Hank Ostrow | Investigator | Calm | Day 3 call, Notebook | P2 |
| Det. Walt Ostrow | Investigator | Calm | Tip list call | P2 |
| Dr. Victor Sandoval | Expert | Calm | Bite overlay, court | P2 |
| Paul Greer | Defense | Calm, sharp | Court objections | P1 |
| Adrian Vale | Culprit | Calm, nervous | Interviews, lineup No. 4, court | P1 |
| Marcus Doyle | Suspect | Nervous, hostile | Interview | P1 |
| Leon Pratt | Suspect | Calm | Interview | P1 |
| Simon Kerr | Suspect | Hostile | Phone interview | P1 |
| Clara Moss | Survivor | Guarded, calm | Interview, lineup, ending | P1 |
| Megan Hart | Witness | Guarded, relieved | Interview | P1 |
| Tom Reyes | Witness | Calm | Library hotspot, Notebook | P2 |
| Jess | Witness | Calm | Dorm hotspot, Notebook | P3 |
| Ben Sato | Witness | Calm | Carrow hotspot, Notebook | P3 |
| Ice cream stand worker | Witness | Calm | Mall hotspot, Notebook | P3 |
| Rita | Witness | Calm | Westbrook hotspot, Notebook | P3 |
| Granger Heights neighbour | Witness | Calm | Granger hotspot, Notebook | P3 |
| Kyle Benson | Witness | Calm | Benson hotspot, Notebook | P3 |
| Lineup fillers | Lineup | None | Lineup builder, 8 faces made from swaps | P2 |
| Victim folder | Ellen, Nora, June | None | Notebook, intro. One folder graphic with a name label | P1 |
| Unknown person | Not met | None | Notebook placeholder | P1 |

Face system parts: 2 head shapes, 6 hair styles in 6 colours, 4 skin tones, 6 shirt colours, extras (mustache, glasses, cap, uniform collar, tie). Mood = eyebrows and mouth only.

## Scenes and maps

8 scenes (3 of them reusable templates) and 1 map cover all of Case A; hotspot positions are set in the case data, so the art only needs clear spots to place them.

| Asset | Template or one-off | Used for | Props that change per place | Priority |
| --- | --- | --- | --- | --- |
| Parking lot at night | Template | Carrow State lot, Halden Mall lot, Granger Heights, Benson driveway | Guard booth, ice cream stand, houses, a parked Comet | P1 |
| Indoor room | Template | Ellen's dorm, Adrian's apartment, Westbrook classroom | Desk, bookshelf, closet, bucket, poster | P1 |
| College library | One-off | Maple Ridge library | Front desk, bike rack outside the window, noticeboard | P1 |
| Car interior | One-off | Day 3 car search | Glovebox, trunk, seat, bag | P1 |
| Sheriff's office | One-off | Briefing and day end background | Desk, phone, case files, window by time of day | P2 |
| Forensic lab | One-off | Lab mini-game background | Microscope, bench, evidence bags | P2 |
| Courtroom | One-off | Court, objections, verdict | Judge, jury box, defense table | P1 |
| Interview room | Template | Behind every interview portrait | Table, lamp, one-way mirror | P2 |
| Halden Valley map, 1975 | One-off | Main map, case map on the Board | Towns, river, roads; pins drawn by code | P1 |
| Title screen archive shelf | One-off | Title, case select | Case boxes, labels | P2 |
| Cold open panels | 4 stills | Case A intro | Library at night, clippings, tan car, Rosa's desk | P3 |
| Case boxes | 2 | Case select | Year label, title | P1 |

Keep every scene 16:10, with the bottom third quiet so hotspot buttons and text stay readable. Night scenes share one palette so the four parking lots feel like one valley.

## Evidence icons

12 category icons cover every card in Case A; each card picks one.

| Icon | Cards using it |
| --- | --- |
| Witness statement (speech bubble on paper) | A01, A05, A08, A11, A12, A14, A15, A18, A23, A33 |
| Case file folder | A06, A07, A28 |
| Diary or notebook | A04 |
| Receipt | A25, A31, A32 |
| Record or list (DMV, shift log, registration, rota) | A09, A17, A19, A24 |
| Handcuff | A13, A21 |
| Key | A36 |
| Microscope or hair | A35 |
| Tooth or bite | A02, A37 |
| Disguise (mask, mustache) | A22 |
| Tools (crowbar, rope) | A20 |
| Quote (what a suspect said) | A10, A26, A27, A29, A30, A38, R1, R2, R3 |

Also needed: 10 pin colours (one per connection), a face-down card back, and a reliability tag in 4 colours (High, Medium, Low, Context).

## UI kit

Build these once as Figma components; every screen in the Screens tab is made from them.

| Component | States or variants | Where | Priority |
| --- | --- | --- | --- |
| Top bar | Solo, team (shared AP line) | Every in-case screen | P1 |
| Action point dots | Full, used, last one warning | Top bar | P1 |
| Tab buttons with badge | Normal, new cards count, "!" connection ready | Board, Notebook, Map | P1 |
| Buttons | Primary, secondary, disabled | Everywhere | P1 |
| Action row | Available, locked (dashed, reason), done, revisit free, player name in team mode | Map | P1 |
| Paper panel | Plain, folding (closed bar with summary, open) | Briefing, goal, case map, notebook | P1 |
| Speech bubble | Name tag colour per speaker | Briefings, interviews, objections | P1 |
| Evidence card | Title only, open, selected (red), hint (yellow), face down, with pins | Board, court, present evidence | P1 |
| Pin | 10 colours | Board cards, suspect cards, goal list | P1 |
| Suspect card | No evidence, under suspicion, alibi found, cleared | Board | P1 |
| Hotspot | Pulsing, inspected | Places, car search | P1 |
| Toast | Single line, two lines | Everywhere | P1 |
| Stamps | CASE number, EYES ONLY, PRESSURE, FOR NAME ONLY, GUILTY, NOT GUILTY | Intro, team screens, verdict | P1 |
| People tile | Met (portrait, name, role), not met (dashed silhouette) | Notebook People | P2 |
| Progress blocks | Empty, filled | Notebook Places | P2 |
| Timeline row | Date, event | Notebook Timeline | P2 |
| Court slots | Empty, filled | Court | P1 |
| Score bars and rank badge | Strength, Integrity, Teamwork; 4 ranks | Verdict | P1 |
| Player setup row | Name field, role label, stepper | Team setup | P2 |
| Timer | Idle, counting, done | Morning meeting | P3 |
| Hand-off and debrief screens | Waiting, revealed, briefed | Team mode | P2 |

Fonts: Special Elite for headings and stamps, Inter for everything readable. Colours as in the Screens tab style guide.

## Mini-game art

| Mini-game | Art needed | Reuses | Priority |
| --- | --- | --- | --- |
| Car search | Car interior scene | Scene list | P1 |
| Tip list cross check | 3 typed paper lists | Paper panel, typewriter font | P1 |
| Lineup builder | 9 faces in a row, selection frame | Face system | P2 |
| Microscope compare | Round microscope view, 3 reference cards with feature rows | Evidence card style | P2 |
| Key fit | Handcuff close-up, 5 keys, lock turning to green | None | P2 |
| Bite overlay | Apple core photo, clear overlay with teeth outline, rotate slider | Slider from UI kit | P3 |

Case B will need: DNA marker table, freezer drawer with 6 labelled boxes, family tree nodes and record cards, the KinLink site screen, a stakeout street view.

## Sound and motion

12 short sounds and 6 motions; all optional for the demo except the stamp and the pin drop, which make connections feel rewarding.

| Sound | Plays when | Priority |
| --- | --- | --- |
| Pin drop | A connection is correct | P1 |
| Soft thud | A connection is wrong | P2 |
| Stamp | Verdict, case number, Eyes Only | P1 |
| Paper flip | New card, opening a card | P2 |
| Typewriter keys | Briefing text appears | P3 |
| Phone ring | Day 3 call, Walt's call | P2 |
| Door and footsteps | Entering a place | P3 |
| Key turn and click | Key fit success | P2 |
| Gavel | Court starts, verdict | P2 |
| Crowd murmur | Courtroom ambience | P3 |
| Rain and clock ticking | Title screen ambience | P3 |
| Timer beep | Meeting timer ends | P3 |

Motion: stamp lands with a small bounce; card flips face up after a debrief; pin drops in; toast slides up; hotspot pulses; reliability tags flip one by one on the verdict. Turn all motion off when the device asks for reduced motion.

## Specs and workflow

| Asset type | Size | Format | File name example |
| --- | --- | --- | --- |
| Portrait | 256 × 256, circle-safe centre | SVG, or PNG under 60 KB | case-a/portrait-clara-guarded.svg |
| Scene | 1280 × 800 (16:10) | SVG, or WebP under 200 KB | case-a/scene-parking-night.webp |
| Map | 1280 × 800 | SVG | case-a/map-valley-1975.svg |
| Evidence icon | 48 × 48 on a 4 px grid | SVG | shared/icon-receipt.svg |
| UI component | Built at phone width, 375 px | Figma components, exported as CSS or SVG | shared/stamp-guilty.svg |
| Sound | Under 2 seconds, ambience under 30 seconds loop | MP3 or OGG, under 100 KB each | shared/sfx-pin-drop.mp3 |

Style rules: flat shapes with 3 or 4 tones, light from the top left, thin dark outlines only on objects you can tap, palette from the Screens style guide, no real photos and no real people.

Workflow:

1. Build the UI kit and the face system first in one Figma file (UI and art owner).
2. Make the P1 scenes and portraits; drop them into the prototype in place of the placeholder shapes to check they read at phone size.
3. Export with the file names above into one shared folder so the builder can link them straight from the case data.
4. Free sources only (Google Fonts, free icon packs, royalty-free sounds), listed on the Credits screen. AI image tools are fine for scenes if every image goes through the same palette pass so they match.
