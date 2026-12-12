# ALSAKAKER — Moonlight Adventure

An original English-language HTML5 platform adventure starring Layla and Layali. Glossy toy-style characters, moonlit gothic environments, bat enemies, eight stages, seven mandatory puzzle gates and original synthesized music.

## Play locally

Serve the repository root over HTTP (JavaScript modules do not work from a file URL):

```sh
python3 -m http.server 8000 
```

Open http://localhost:8000 . No installation, build step, account or API key is required by the game itself. A managed preview link may have its own sign-in gate; the standalone upload has none.

## Upload to an HTML5 game website

The accompanying `alsakaker-moonlight-html5.zip` has `index.html` at its root beside the JavaScript, CSS and `assets/` directory. Upload that archive to a host that accepts self-contained HTML5 games. Keep the directory layout. Landscape is recommended; portrait and touch controls are supported. The canvas adapts to an iframe. Full screen is available when allowed by the embedding host.

There are no external fonts, CDN dependencies, analytics, ads, web requests to third-party services, payment features or portal SDKs. Audio unlocks after a user gesture. A hosting platform may have additional SDK, licensing, moderation or commercial requirements; these have not been integrated or submitted to any portal.

## Controls

- Move: A/D or left/right keys; touch direction buttons.
- Jump: Space, W or Up. Hold for height; press again for a double jump.
- Magic: X/J or the star button. Recharges automatically.
- Dash: Shift/K or DASH. A short invulnerable burst with a cooldown.
- Switch sister: C/Q, 1/2 or the portrait button. The second sister visually follows your previous path. This is one-player play with switchable heroes, not two simultaneous player inputs.
- Pause: P/Escape, pause button, focus loss or leaving the tab.

Layla has wider magic and a larger star pickup radius. Layali has piercing magic and faster energy recovery. Sisters share hearts, keys and stage progress. Defeated enemies and collected items stay collected after a checkpoint return. Replaying a stage begins it fresh. A saved game belongs to the current browser and origin; moving the game to another site does not automatically migrate saves.

## Adventure

| Stage | Main mechanic | Gate afterwards |
|---|---|---|
| Moon Gate | Double-jump exploration | Moon riddle |
| Whispering Walls | Moving platforms | Three ordered seals |
| Glowing Grove | Bounce mushrooms | Firefly memory |
| Firefly Falls | Updrafts and diving bats | Crystal lights puzzle |
| Clockwork Climb | Vertical ascent and lifts | Clockmaker arithmetic |
| The Chasing Mist | Pursuing fog | Linked gears |
| Crystal Causeway | Armour and crystal hazards | Rune cipher |
| Bat King’s Tower | Three-phase boss | Finale |

Three moon keys are required at the exit. The boss also has to be defeated in the finale. Clearing a stage records stars; solving its separate gate unlocks the next stage. Hints and retries do not cost money or consume lives. Three stars require collecting at least 65% of the gold stars, finishing with no checkpoint returns and taking at most two hits.

## Source

- `game.js`: fixed-step movement, jump buffer, coyote time, combat, checkpoints, fog and boss.
- `data.js`: stage layouts, mechanics, puzzle definitions and save validation.
- `render.js`: responsive camera, generated sprite atlases, parallax, projectiles, particles and impacts.
- `main.js`: menus, keyboard/pointer controls, audio, saving, unlock flow and puzzle interaction.
- `audio.js`: eight original procedural music themes and fifteen effects. See AUDIO-CREDITS.md.
- `assets/`: all local compressed art. Eight 384 px frames per hero and eight bat frames.
- `scripts/*art*.md`: art production notes and asset contracts.
- `tests/`: game rules and physics regression checks.

## Verify

Use Node.js 22 or newer:

```sh
npm test
npm run check
node scripts/verify-traversal.mjs
```

The traversal verifier simulates real jump/dash physics for 117 route and key-landing connections. It isolates geometry by removing enemies, wind and bounce pads; it is not an end-to-end human playthrough or a completion bot. Tests separately exercise combat, checkpoint persistence, moving platforms, special mechanics, save gating and all seven puzzle solutions. Desktop and emulated portrait/landscape browser QA supplements these checks; physical mobile hardware and third-party portal certification are not claimed.

## Rights

Original characters, artwork, game rules and dialogue were created for this family project using the supplied likeness references. No Nintendo, Mario, Dracula-film or other third-party game assets, music, logos, levels or code are included. Original audio is CC0 as specified in AUDIO-CREDITS.md. That audio dedication does not license the family likenesses, portraits or other visual assets. No general third-party redistribution license is added to the family artwork or source by this package.
