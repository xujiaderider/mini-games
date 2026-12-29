# INKBOUND

## A Single-File Wuxia Tactics Game

**INKBOUND** is a browser-based tactical role-playing game set in a fictional wuxia world. The campaign is divided into **four books of six battles each** — twenty-four stages in total — with a named commander at the end of every book, dramatic boss close-ups, optional challenge objectives, a light post-battle camp, and a persistent **Legacy** progression layer outside the campaign.

The entire game is contained in `moying-shanhe.html`. It uses no external images, fonts, audio files, libraries, or network requests. All terrain, characters, portraits, effects, music, and sound are generated at runtime with HTML Canvas, CSS, and the Web Audio API. All player-facing text is in English.

---

## 1. Running the Game

1. Open `moying-shanhe.html` in a modern browser.
2. Select **New Journey**.
3. Choose a difficulty: Merciful, Wanderer, or Asura.
4. No installation, local server, or internet connection is required.

Desktop is best at 1280 × 800 or larger. Mobile portrait is supported; landscape gives a wider battlefield. The game needs Canvas 2D, Web Audio, and `localStorage`.

---

## 2. Campaign Structure

| Book | Title | Stages | Closing Boss |
| --- | --- | --- | --- |
| I | The Painted River | 1-1 to 1-6 | Guo Shanhu, Tiger of Blackwind |
| II | Snow and Sand | 2-1 to 2-6 | Ghost Mask, Xuan-yin Shadow Envoy |
| III | The Capital | 3-1 to 3-6 | Zhao Yulin, Xuan-yin Capital Master |
| IV | Heaven's Terrace | 4-1 to 4-6 | Duan Wujiu, Leader of Xuan-yin |

Each book contains ordinary battles, a survival or route battle, an elite battle with a close-up, and a chapter boss. A camp follows stages 3 and 6. The final stage leads into the ending.

### Chapter Selection

The journey screen shows the four book nodes on an ink map. The bottom dock previews the selected stage, objective, feat, party size, and Renown.

The **Campaign Scroll** opens the full chapter sheet. Each book has its own route map:

- **Book I — The Painted River:** a winding river route.
- **Book II — Snow and Sand:** a mountain switchback through snow and desert.
- **Book III — The Capital:** a ring of city districts around the palace.
- **Book IV — Heaven's Terrace:** the long ascending stair.

Every stage node shows its number, name, and status; boss, camp, and recruitment stages carry a small marker. Cleared, current, and locked states are colour-coded. Selecting an open node opens its briefing; selecting a cleared node opens the replay briefing.

---

## 3. Replay and Light Grind

- Cleared stages remain replayable from the journey screen or the Campaign Scroll.
- A replay awards **reduced Renown** but retains full experience.
- Replays do not advance the story, consume camp rewards, or overwrite progress.
- The result screen labels a replay as **Sparring Complete**.
- Renown can be spent on permanent Legacy foundations.

This creates an optional light grind loop: replay a favourite battlefield, gain levels, then invest Renown in long-term bonuses.

---

## 4. Controls

### Desktop

| Action | Input |
| --- | --- |
| Select / confirm | Left click |
| Pan camera | Drag |
| Zoom | Mouse wheel |
| Confirm forecast | Enter |
| Cancel / close | Esc |
| Attack / Skill / Item / Wait | `A`, `S`, `I`, `W` |
| End turn | `E` |
| Help | `H` |

### Mobile

Tap to select, move, attack, and confirm. Drag to pan. Pinch to zoom. The action dock uses large touch targets and respects safe-area insets.

---

## 5. Battle System

### 5.1 Turn Flow

Battles alternate between **Player Phase** and **Enemy Phase**. Each living hero may move and act once. Ending the turn lets every living enemy act once. The battle ends when the objective is complete or every hero is downed.

### 5.2 Terrain

| Terrain | Cost | Effect |
| --- | --- | --- |
| Grassland / Road | 1 | No bonus |
| Forest | 2 | +15 avoid |
| Hill | 2 | +10 avoid, +1 defence |
| Snowfield | 1 | +4 avoid; slowed on snow maps |
| Sand / Dune | 1 / 2 | Dune +5 avoid |
| Bridge | 1 | Choke point |
| Rampart / Stone Hall | 1 | +5 to +10 avoid, +2 defence |
| Spirit Spring | 1 | Restores HP and breath each turn |
| Chest | 1 | Opens when a hero ends movement on it |
| Deep Water / Rock / Wall | — | Impassable |

### 5.3 Field Rules

Every map has a distinct mechanic, shown in the briefing, battle intro, HUD, and tile inspector.

| Map | Rule | Effect |
| --- | --- | --- |
| Rain Ferry / Reed Marsh | **Rain Veil** | Attacks from 2+ tiles away suffer −12 hit. |
| Bamboo Ridge / Blackwind | **Thicket Cover** | Deep forest grants an additional +10 avoid. |
| Broken Bridge | **Bridge Choke** | Units on a wooden bridge gain +2 defence and +10 avoid. |
| Snow Pass / Cold Mountain | **Snowdrift** | Open snow costs 2 movement; ranged attacks suffer −8 hit. |
| Desert Road / Wild Goose Fort | **Sandstorm** | Open sand grants +10 avoid; ranged attacks suffer −15 hit. |
| Mirror Lake / Lake Causeway | **Moon Tide** | Units adjacent to deep water recover 2 HP each turn. |
| Capital Outskirts / Palace Gate | **Lantern Watch** | Units on lantern walks or markets gain +10 hit and +6 critical. |
| Shadow Valley / Law Hall | **Narrow Pass** | Ruined walls and ramparts grant +2 defence; defenders beside walls cannot be flanked. |
| Cloud Stairs / Heaven's Terrace | **Dragon Pulse** | Units on stone halls or plazas recover 1 HP and 1 inner breath each turn. |

### 5.4 Combat

- **Hit chance** uses skill, speed, weapon accuracy, weapon triangle, flanking, terrain, and field rules.
- **Damage** uses attack, weapon might, defence, terrain, passives, and field rules.
- **Critical chance** uses weapon critical, skill, defender skill, and lantern light.
- **Follow-up attacks** occur at +4 speed.
- **Counterattacks** require the defender to survive, reach the attacker, and not be blocked by a skill.
- **Flanking** grants +6 hit per adjacent ally, up to +12.
- **Weapon triangle:** sword beats saber, saber beats fist, fist beats sword.
- Darts have a minimum range of 2. Staves cannot attack.

### 5.5 Objectives and Feats

- **Rout** — defeat every enemy.
- **Boss** — defeat a named commander.
- **Survive** — hold for a set number of turns.

Each stage has an optional feat: win within a turn limit, avoid all downed heroes, or open every chest. Completing it grants an extra boon at the next camp.

### 5.6 Downed Heroes and Auto Battle

A hero at 0 HP leaves the current battle but returns next stage. The campaign does not use permanent death. If every hero is downed, the battle is lost and can be retried.

**Auto** lets the planner control the Player Phase using the same rules: movement, damage, hit chance, counterattack risk, terrain, field rules, healing, skills, and salves. It receives no bonuses.

### 5.7 Feedback

Combat includes lunges, recoil, directional shake, impact flashes, multi-hit labels, punch-scaled damage numbers, skill cut-ins, ink slashes, projectiles, optional vibration, and boss/elite close-ups.

---

## 6. Heroes and Growth

| Hero | Role | Signature Trait |
| --- | --- | --- |
| Shen Yan | Balanced swordsman | Evasion and critical at healthy HP |
| Gu Changfeng | Heavy saber fighter | Damage reduction at healthy HP |
| Su Wanyue | Staff healer | Stronger healing and self-regeneration |
| A-Qi | Durable monk | Damage reduction and critical resistance |
| Ye Jinghong | Dart specialist | Accuracy bonus at range 2 |
| Wen Qing | Qin support | Adjacent allies gain accuracy |

Recruitment stages: 1-2, 1-4, 2-1, and 3-1.

Heroes gain experience from attacks, healing, skills, and defeats. Level-ups improve HP, attack, defence, speed, skill, or inner breath; weapons improve at level thresholds.

### Camp and Boons

After stages 3 and 6, three boons are offered. Choose one, or two if the feat was completed. Boons grant attack, defence, speed, skill, max HP, movement, inner breath, supplies, or healing.

### Legacy

Renown persists outside the campaign and can be spent on permanent foundations: max HP, attack, defence, speed, skill, inner breath, healing, experience gain, and starting salves. Legacy survives a new journey, and new recruits benefit immediately.

---

## 7. Saving and Settings

Local storage holds three categories:

1. **Campaign save** — current stage, unlocked progress, roster, boons, pending camp, difficulty, and recorded arc scenes.
2. **Settings** — sound, music, animation speed, screen shake, and difficulty.
3. **Legacy save** — Renown, purchased foundations, and best stage reached.

A campaign save is written at the start of a journey, after a victory, at camp, and when a boon is chosen. Mid-battle progress is not saved. Difficulty can be changed between battles in Settings.

---

## 8. Technical Design

- Battlefield: HTML Canvas 2D with layered ink-wash treatment.
- UI: HTML/CSS overlay for crisp text and touch targets.
- Backgrounds, terrain boards, decorations, chests, and portraits are cached.
- Portraits are complete procedural ink busts with head, shoulders, sleeves, collar, cuffs, weapon, and a soft bottom fade.
- Device pixel ratio is capped for mid-range mobile hardware.
- Enemy AI uses a lightweight Dijkstra search.
- Rendering pauses while the page is hidden.
- Music and sound are synthesized with the Web Audio API using a pentatonic palette.

---

## 9. Files

| File | Purpose |
| --- | --- |
| `moying-shanhe.html` | Complete game |
| `readme.md` | Project overview and quick start |
| `game_manual.md` | Detailed design and rules manual |
| `INKBOUND_package.zip` | Delivery package |

---

## 10. Testing Checklist

| Area | Check |
| --- | --- |
| Load | No console errors; title scene renders |
| Title | New Journey, Continue, Legacy, Settings |
| Journey map | Four book nodes, six-stage strip, boss/camp markers |
| Campaign Scroll | Four distinct route maps; 24 stages; cleared/current/locked |
| Battle | Move, attack, forecast, counterattack, skill, item, wait |
| Field rules | All nine map mechanics change combat |
| Boss | Cut-in portrait, name, title, quotation, defeat |
| Camp | Stage 3 and stage 6; feat grants two boons |
| Replay | Reduced Renown, EXP retained, story unchanged |
| Legacy | Spend Renown; permanent bonus applies |
| Ending | Final boss, Book IV outro, ending card |
| Mobile | Portrait/landscape, chapter maps, boss cut-in, story portrait |
| Performance | Stable frame time during combat and effects |

---

## 11. Design Notes

**INKBOUND** is a work of fiction. Its characters, factions, places, and events are invented. It does not depict real people or real historical events.

The design goal is a compact tactics campaign that can be finished in a few sittings, then revisited through optional replays and Legacy growth. Every book ends with a named opponent and a close-up: road, battle, camp, boss, new road.
