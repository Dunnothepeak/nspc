# NSPC Sim

A mobile browser simulation game based on the National Schools Press Conference (NSPC) — News Writing category.

## How to Play

Open `index.html` in a browser. Optimized for **Android landscape** mode.  
Works fully offline — no server needed.

## File Structure

```
index.html          ← entry point
css/
  base.css          ← variables, reset, common components
  screens.css       ← title, training, presscon, Q&A, results screens
  writing.css       ← writing phase & drag-drop
  awards.css        ← awards ceremony & podium
js/
  data.js           ← all press con scripts, competitor pools, skills, training data
  state.js          ← game state & localStorage save/load
  ui.js             ← shared UI utilities (transitions, pips, stats bar)
  presscon.js       ← press conference VN system & Q&A phase
  writing.js        ← drag-and-drop writing phase
  scoring.js        ← score calculation with stat multipliers & skill bonuses
  competitors.js    ← NPC competitor generation & leaderboard rendering
  awards.js         ← awards ceremony, podium, curtain animation, confetti
  training.js       ← training module with adviser hints
  game.js           ← main game controller & stage progression
```

## Competition Stages

| Stage | Competitor Names |
|---|---|
| Application | Random Filipino names |
| Sub-Office SPC | Barangays of Talisay, Batangas |
| DSPC | Municipalities of Batangas |
| RSPC | Other CALABARZON delegations |
| NSPC | Regional delegations of the Philippines |

## Game Loop per Stage

1. **Training** — Arrange a sample press conference article, get vague adviser feedback, interpret the hint to earn stat upgrades and skill unlocks
2. **Press Conference** — VN-style dialogue with typing animation; Note up to 10 lines using the ✎ NOTE button
3. **Q&A Phase** — Pick 1 question (1–3 choices based on Observation stat); optionally note the answer
4. **Writing Phase** — Drag-and-drop your notes into 5 article blocks (Headline, Lead, Supporting Lead, Body, Additional Info)
5. **Results** — Score breakdown + leaderboard vs NPC competitors
6. **Awards Ceremony** — Curtain reveal, top-3 podium, confetti, placement banner

## Stats

| Stat | Effect |
|---|---|
| Writing | Score multiplier |
| Speed | Typing animation speed |
| Observation | Number of Q&A questions shown (1–3) |
| Composure | (future: pressure event resistance) |
| Intuition | (future: hint accuracy) |

## Hosting on GitHub Pages

1. Push this folder to a GitHub repo
2. Go to **Settings → Pages → Source: main branch / root**
3. Access at `https://yourusername.github.io/repo-name/`
