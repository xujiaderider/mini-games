# INKBOUND — Game Manual

## 1. Project Overview

**INKBOUND** is a single-file tactical role-playing game set in a fictional wuxia world. The project combines grid-based tactical combat with a four-book, twenty-four-stage campaign, character growth, optional challenge objectives and a persistent meta-progression layer. Each book ends with a named boss and a dramatic close-up.

The design references the clarity and pacing of classic console tactics games: player-phase and enemy-phase turns, movement and attack ranges, terrain effects, weapon relationships, counterattacks and permadeath-adjacent risk. The visual direction references Chinese ink-wash landscape painting, paper texture, seal stamps and calligraphic composition.

All visual and audio assets are generated procedurally at runtime. The game contains no external image, font, audio or library dependencies.

---

## 2. Running the Game

### 2.1 Requirements

- A modern desktop or mobile browser with Canvas 2D, Web Audio and `localStorage` support.
- A screen with a minimum practical width of approximately 360 CSS pixels.
- No server, package manager or build step is required.

### 2.2 Launch

Open `moying-shanhe.html` directly in a browser. Select **New Journey** on the title screen, choose a difficulty, and follow the story into the journey map.

### 2.3 Recommended Display

The game supports both landscape and portrait. Landscape offers a wider battlefield view on phones; portrait uses a focused camera and supports dragging and pinch-zoom.

---

## 3. Game Flow

1. **Title screen** — begin a new journey, continue a saved journey, open Legacy, or change settings.
2. **Story scene** — dialogue and narration advance by touch or click. Scenes can be skipped.
3. **Journey map** — select the current book and battle, inspect the objective and enter battle. The **Campaign Scroll** opens a complete list of all twenty-four stages.
4. **Battle briefing** — review the objective, optional feat, field rule, supplies and party.
5. **Battle** — complete the objective through tactical play or Auto battle.
6. **Result screen** — review turns, downed heroes, chests, feat completion and Renown earned.
7. **Post-battle story** — narrative resolution and recruitment.
8. **Camp** — after stages 3 and 6 of a book, choose one boon, or two if the feat was completed.
9. **Return to the journey map** — the next stage is unlocked. Other victories return directly to the map.

The final battle replaces the camp step with the Book IV outro and the ending sequence.

---

## 4. Battle System

### 4.1 Turn Structure

Battles alternate between a **Player Phase** and an **Enemy Phase**.

- During the Player Phase, each living hero may move and perform one action.
- A hero may move within their movement range and then attack, use a skill, use an item, or wait.
- A hero may also act from their current tile without moving.
- Ending the turn allows every living enemy to act once.
- The turn counter increases when the next Player Phase begins.
- The battle ends when the objective is completed, or when every hero is downed.

### 4.2 Movement and Terrain

Movement is calculated on a four-direction grid. Each terrain tile has a movement cost, an evasion bonus and a defence bonus.

| Terrain | Cost | Effect |
| --- | --- | --- |
| Grassland / Road | 1 | No bonus |
| Forest | 2 | +15 avoid |
| Hill | 2 | +10 avoid, +1 defence |
| Snowfield | 1 | +4 avoid; open snow costs 2 movement on snow maps |
| Sand / Dune | 1 / 2 | Dune +5 avoid; open sand gains field-rule cover on desert maps |
| Bridge | 1 | Choke point; gains field-rule defence on bridge maps |
| Rampart / Stone Hall | 1 | +5 to +10 avoid, +2 defence |
| Deep Water / Rock / Wall | — | Impassable |
| Spirit Spring | 1 | Restores HP and breath at the start of the Player Phase |
| Chest | 1 | Opens when a hero ends movement on it |

Enemy units block movement. Allied units may be passed through, but a unit may not end movement on an occupied tile.

#### Field Rules

Each map has one named mechanic. The rule is shown in the battle briefing, repeated on the battle intro card, and reflected in the tile inspector and unit card.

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

These rules are not cosmetic. Rain and sand suppress ranged parties; snow slows open-ground movement; bridges and walls reward an anchored defender; water and stone tiles create healing positions; lantern light rewards a specific tile.

### 4.3 Combat Calculation

Combat uses the following approximate rules:

- **Hit chance** is based on the attacker's skill, the defender's speed, weapon accuracy, weapon triangle advantage, flanking bonuses and terrain evasion.
- **Damage** is based on attack, weapon might, the defender's defence and terrain defence.
- **Critical chance** is based on weapon critical, skill and the defender's skill.
- **Follow-up attacks** occur when a unit's speed exceeds the defender's speed by 4 or more.
- **Counterattacks** occur when the defender is alive, has a weapon that can reach the attacker, and is not prevented by a skill.
- **Flanking** grants +6 hit for each allied unit adjacent to the target, up to +12.
- **Weapon triangle**: sword beats saber, saber beats fist, fist beats sword. Advantage improves hit and damage; disadvantage reduces them.
- Dart and qin weapons are neutral in the triangle. Staves cannot attack.
- Darts have a minimum range of 2 and cannot attack adjacent enemies.

### 4.4 Status Effects

| Status | Effect |
| --- | --- |
| Poison | Loses HP at the start of the affected side's phase; lasts two turns. |
| Stun | The affected unit cannot act on its next phase. |
| Guard | Defence is increased for a limited number of turns. |
| Sunder | Defence is reduced for a limited number of turns. |

### 4.5 Skills and Items

Each hero has one active skill. Skills consume **inner breath** and may require a target, a target tile, or affect an area around the user. Skills include multi-hit strikes, armour-breaking strikes, area healing, stun attacks, area-of-effect projectiles and party buffs.

Shared supplies include:

- **Healing Salve** — restores 40% of maximum HP.
- **Breath Pill** — restores 4 inner breath.
- **Antidote** — removes poison.
- **Great Elixir** — restores all HP.

Items are shared by the party and are shown in the battle action menu.

### 4.6 Objectives and Feats

Each stage has one primary objective:

- **Rout** — defeat every enemy.
- **Boss** — defeat a named commander.
- **Survive** — hold out for a set number of turns.

Each stage also has an optional **feat**, such as winning within a turn limit, avoiding all downed heroes, or opening every chest. Completing the feat grants an additional boon choice at camp.

### 4.7 Downed Heroes and Defeat

When a hero's HP reaches 0, that hero is removed from the current battle. Heroes return for the next stage, so the campaign does not use permanent death. If every hero is downed, the battle is lost; the player may retry or return to the journey map.

### 4.8 Auto Battle

The **Auto** button lets the game control the Player Phase. The auto planner evaluates reachable tiles, predicted damage, hit chance, counterattack risk, terrain and target priority. It can move, attack, heal allies, use offensive skills and consume healing salves when a hero is in danger. Pressing Auto again returns control to the player.

Auto battle uses the same rules as manual play and does not receive stat bonuses.

---

## 5. Heroes and Growth

### 5.1 Party

The campaign introduces six heroes, each with a distinct tactical role:

| Role | Combat Style | Signature Trait |
| --- | --- | --- |
| Swordsman | Balanced, high speed and skill | Evasion and critical bonuses at healthy HP |
| Saber fighter | High HP and defence | Damage reduction at healthy HP |
| Healer | Staff support, area healing | Stronger healing and self-regeneration |
| Monk | Durable fist fighter | Damage reduction and critical resistance |
| Dart specialist | Long-range pressure | Accuracy bonus at range 2 |
| Qin support | Ranged control and party buffs | Adjacent allies gain accuracy |

### 5.2 Experience and Level-Ups

Heroes gain experience by attacking, healing, using skills and defeating enemies. A battle-completion bonus is also awarded. At 100 experience (adjusted by level), the hero gains a level and may gain HP, attack, defence, speed, skill or inner breath.

Weapons improve automatically at level thresholds, gaining names and additional might, accuracy and critical chance.

### 5.3 Boons and Camp

After stage 3 and stage 6 of each book, the party rests at a camp. Three randomly selected boons are offered. The player chooses one, or two if the feat was completed. Boons affect the whole party and include:

- Attack, defence, speed, skill and max HP increases.
- Additional movement (once only).
- Additional inner breath.
- Extra supplies each battle.
- Increased healing.

Other victories return directly to the journey map. Camp is skipped when replaying a cleared stage.

### 5.4 Legacy Progression

Legacy is a persistent progression system outside the campaign. Victories award **Renown**, which can be spent at the title screen or journey map on permanent foundations:

- Max HP
- Attack
- Defence
- Speed
- Skill
- Inner breath
- Healing
- Experience gain
- Starting salves

Legacy upgrades persist across new journeys, and newly recruited heroes benefit immediately. This system provides long-term progression and gradually lowers the difficulty of repeated campaigns.

### 5.5 Replay and Light Grind

Cleared stages remain selectable from the journey map or the Campaign Scroll. A replay:

- Awards reduced Renown compared with a first clear.
- Retains full experience for every participating hero.
- Does not advance the story or consume camp rewards.
- Is labelled **Sparring Complete** on the result screen.

This creates an optional light grind loop. A player who is short on levels or Renown can replay a favourite battlefield, then spend the Renown on permanent Legacy foundations. No stage must be replayed to finish the campaign.

---

## 6. Campaign Structure

The campaign contains four books of six stages each.

### Book I — The Painted River

1. **1-1 Rain Ferry** — riverside ambush and tutorial battle.
2. **1-2 Reed Marsh** — recruitment of Su Wanyue.
3. **1-3 Broken Bridge** — bridge defence and survival objective.
4. **1-4 Bamboo Ridge** — elite battle against Lei Hu; recruitment of A-Qi.
5. **1-5 Blackwind Path** — chest-focused route battle.
6. **1-6 Blackwind Stockade** — boss battle against Guo Shanhu.

### Book II — Snow and Sand

1. **2-1 Snow Pass** — recruitment of Ye Jinghong.
2. **2-2 Cold Mountain Temple** — snowbound survival battle.
3. **2-3 Desert Road** — chest-focused desert battle.
4. **2-4 Wild Goose Fort** — elite battle against Tuoba Lie.
5. **2-5 Oasis Ruins** — poisoned wells and a defensive rout.
6. **2-6 Ghost Shrine** — boss battle against Ghost Mask.

### Book III — The Capital

1. **3-1 Mirror Lake** — recruitment of Wen Qing.
2. **3-2 Lake Causeway** — narrow-water survival battle.
3. **3-3 Water Altar** — elite battle against Lady Shui.
4. **3-4 Capital Outskirts** — lantern streets and chests.
5. **3-5 Palace Gate** — elite battle against Xing Jiu.
6. **3-6 Capital Hall** — boss battle against Zhao Yulin.

### Book IV — Heaven's Terrace

1. **4-1 Shadow Valley** — the road into the cult's last valley.
2. **4-2 Valley Altar** — survival against the ritual guard.
3. **4-3 Law Hall** — elite battle against Xing Wujiu.
4. **4-4 Cloud Stairs** — the long climb under fire.
5. **4-5 Inner Sanctum** — the final threshold survival battle.
6. **4-6 Heaven's Terrace** — final boss battle against Duan Wujiu.

Each stage reuses one of nine map templates, but map rules, enemy packs, objectives, feats, waves, elites, bosses, chests and story context make the battles distinct. Chapters vary in terrain, weather, objective and background scenery, including river valleys, bamboo forests, broken bridges, snowy temples, deserts, lakes, city streets, valleys and palace terraces.

### 6.1 Chapter Selection

The journey map shows four book nodes and a six-stage strip. The **Campaign Scroll** button opens a full chapter-selection sheet with four book sections and twenty-four stage nodes. Each book uses its own route map: a river bend for Book I, a snow-pass switchback for Book II, a capital ring for Book III, and the long ascending stair for Book IV. Each node shows:

- Stage number and name.
- Objective type.
- Cleared, current or locked state.
- Boss, camp or recruitment marker.
- Objective and feat on hover.

Selecting an open node opens its briefing directly. Selecting a cleared node opens the replay briefing.

### 6.2 Bosses and Close-ups

Every book ends with a boss. Bosses and several elites receive a full-screen cut-in before the first Player Phase:

- Chapter boss: **CHAPTER BOSS**.
- Mid-book elite: **ELITE FOE**.

The cut-in displays a large ink portrait, name, title, quotation, and a click-to-continue prompt. The boss also appears in the objective bar with live HP.

---

## 7. Interface and Controls

### 7.1 Desktop

- Left click to select and confirm.
- Drag to move the camera.
- Mouse wheel to zoom.
- Enter to confirm a forecast.
- Esc to cancel or close.
- `A`, `S`, `I`, `W` for attack, skill, item and wait while the action menu is open.
- `E` to end the turn; `H` for help.

### 7.2 Mobile

- Tap to select, move and confirm.
- Drag to pan the camera.
- Pinch to zoom.
- The action bar uses large touch targets.
- The battle HUD collapses and repositions for narrow screens.
- Safe-area insets are respected on notched devices.

### 7.3 Information Panels

The unit card shows HP, inner breath, core stats, weapon, range, current terrain and passive ability. Tapping an enemy without a selected hero displays their information and highlights their threat range.

The forecast panel shows predicted damage, hit chance, critical chance, follow-up attacks and counterattack damage before a player confirms an attack.

---

## 8. Presentation

### 8.1 Visual Design

The game uses a restrained ink-wash palette: paper, soot-black ink, muted jade, cinnabar red and weathered gold. Terrain, seals, chapter markers and interface panels are drawn with layered brush-like shapes rather than flat geometric primitives.

Title and story illustrations use high-contrast ink silhouettes, conical hats, veils, broken weapons and negative space. Character portraits are deliberately non-photorealistic: each is a complete bust with head, shoulders, sleeves, cuffs, collar, weapon and a soft bottom ink fade, cached after generation. The same portrait system is used in story scenes, the unit card, the roster and boss cut-ins.

### 8.2 Audio Design

Music and sound effects are synthesized with the Web Audio API. The score uses a pentatonic scale, plucked-string synthesis, flute-like tones and sparse percussion. Combat adds layered impacts, low drums, metallic noise and a gong-like critical accent. Music and sound can be toggled independently in Settings.

### 8.3 Feedback and Impact

The combat presentation includes:

- Attacker lunges and defender recoil.
- Directional screen shake.
- Full-screen impact flashes for normal hits, critical hits and lethal blows.
- Multi-hit labels and expanding impact rings.
- Damage numbers with a punch-scale animation and outline.
- Skill cut-in banners with the skill name and actor.
- Ink-slash and projectile effects.
- Camera shake and optional mobile vibration.
- Battle result, level-up and Renown summaries.

---

## 9. Performance Design

The following measures are used to keep the game responsive on mid-range mobile hardware:

- Device-pixel-ratio capped at 1.6 on low-core devices and 2 on other devices.
- Backgrounds generated once and cached per scene, theme and viewport.
- Terrain composed once into an offscreen board canvas.
- Decoration, chest and portrait sprites cached after first generation.
- Touch devices use a reduced ambient particle count.
- Enemy AI uses a lightweight grid Dijkstra search over a small battlefield.
- Rendering pauses while the page is hidden.
- Camera zoom, pan and overview modes reduce the need to render large maps at full detail.
- DOM changes are limited to state changes rather than per-frame updates.

---

## 10. Saving and Settings

The game stores three categories of local data:

1. **Campaign save** — current stage, unlocked progress, roster, boons, pending camp state, difficulty and recorded arc scenes.
2. **Settings** — sound, music, animation speed, screen shake and difficulty.
3. **Legacy save** — Renown, purchased foundations and best stage reached.

A campaign save is written at the start of a journey, after a victory, at camp and when a new boon is selected. Mid-battle progress is intentionally not saved. Legacy data is separate and survives the removal of a campaign save.

Settings can be opened from the title screen, the journey map, or the in-battle pause menu. Difficulty can be changed between battles without starting a new journey.

---

## 11. Testing Summary

The following checks were performed during development:

| Test Area | Result |
| --- | --- |
| Page load without external resources | Pass |
| Title, story, journey map, briefing and camp transitions | Pass |
| New game and continue flows | Pass |
| Roster, Legacy and Settings overlays | Pass |
| Player movement, attack, forecast and counterattack | Pass |
| Healing, skills, items, status effects and chests | Pass |
| Enemy AI movement, attacks and reinforcements | Pass |
| Victory, defeat, retry and retreat flows | Pass |
| Rout, boss and survival objectives | Pass |
| Four-book, twenty-four-stage progression and ending | Pass |
| Chapter Scroll: all 24 stages, cleared/current/locked states | Pass |
| Nine map field rules | Pass |
| Boss and elite cut-ins | Pass |
| Stage-3 and stage-6 camps | Pass |
| Replay: reduced Renown, EXP retained, story unchanged | Pass |
| Auto battle on standard difficulty | Pass |
| Mobile portrait and landscape layout checks | Pass |
| Save, pending camp resume and Legacy persistence | Pass |
| Visible interface language check | Pass; all player-facing text is English |

---

## 12. Known Limitations

- Mid-battle state is not saved; closing the page during a battle returns to the last world-map or camp save.
- The game is designed for a single local player and has no online features.
- Audio begins only after the first user interaction, as required by browser autoplay policies.
- Very old browsers without Canvas 2D or Web Audio are not supported.
- The campaign is linear in story order; completed stages are replayable, but replays do not advance the narrative.

---

## 13. Conclusion

**INKBOUND** is a compact but complete tactical RPG. It combines readable grid combat, a four-book narrative, nine battlefield mechanics, permanent and per-run progression, optional replays, responsive controls, procedural art and music, and a presentation built around a consistent ink-wash wuxia identity. The single-file structure makes it easy to distribute, archive and run without any external environment.
