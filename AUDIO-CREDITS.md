# Alsakaker: Moonlight — original music and sound

The soundtrack and effects in `dist/audio.js` are original procedural audio composed for **Alsakaker: Moonlight**, starring Layla and Layali. All sound is synthesized locally with Web Audio. There are no recordings, sampled music, borrowed game themes, human voices, speech services, external sound files or network requests.

The original musical compositions, instrument synthesis and sound-effect material in this module are dedicated to the public domain under **CC0 1.0 Universal**: https://creativecommons.org/publicdomain/zero/1.0/ . This audio notice does not grant rights to the family likenesses, portraits, character illustrations, names, fonts or other visual assets.

## Eight stage themes

Every theme uses an original eight-bar melody with a varied answering passage, making a sixteen-bar cycle. Accompaniment, harmony, register, percussion and tempo differ by stage. Minor and Dorian colors, gentle bass, sparse mallets and plucked strings give a playful night-adventure mood rather than realistic horror. The soft triangle “moon” lead uses a small pitch glide; it is synthesized and is not a voice or an impersonation.

| Index | Theme | Arabic title | BPM | Meter / lead |
| --- | --- | --- | --- | --- |
| 0 | Moonlit Rooftops | أسطح تحت القمر | 108 | 4/4, pizzicato |
| 1 | Lantern Garden | جنينة الفوانيس | 116 | 4/4, marimba |
| 2 | Clockwork Attic | علية التروس | 124 | 4/4, toy keys |
| 3 | Velvet Bat Waltz | فالس الخفافيش | 114 | 3/4, soft moon lead |
| 4 | Silver Canal | الممر الفضي | 104 | 4/4, silver chimes |
| 5 | Candy Catacombs | سرداب السكاكر | 130 | 4/4, plucked lead |
| 6 | Stormglass Spires | أبراج العاصفة | 138 | 4/4, soft reed |
| 7 | Dawn Beyond the Bats | فجر السكاكر | 134 | 4/4, soft moon lead |

## API

```js
import MoonAudio, {MOON_THEMES} from './audio.js';
const audio = new MoonAudio();
audio.setTheme(0);   // Safe before audio is unlocked.
await audio.unlock(); // Call from a real user pointer or keyboard gesture.
audio.play('jump');  // One effect, not a music-selection method.
audio.setTheme(1);   // New music phrase, short fade of previous notes.
audio.pause(true);   // Silence and stop scheduling immediately.
audio.pause(false);  // Resume if the existing context is running.
audio.setMuted(true);
audio.stop();        // Stop sound and rewind; instance remains reusable.
```

Named `MoonAudio` and default exports refer to the same class. `MOON_THEMES` exports only theme metadata. Theme indices are bounded to 0–7. Repeating `setTheme()` with the same index does not restart the phrase or create another scheduler. After `stop()`, `setTheme()` reactivates the requested music; call `pause(false)` if the instance was also paused. A subsequent user-gesture `unlock()` resumes a browser-suspended context.

`unlock()` resolves to false when audio is unavailable, the context is closed, or browser audio policy still prevents playback. The game can continue silently. No context is created by the constructor or `setTheme()`.

Supported effects: `jump`, `double`, `land`, `cast`, `hit`, `gem`, `key`, `checkpoint`, `win`, `lose`, `puzzle`, `correct`, `wrong`, `dash`, `boss`. Unknown effects safely return false. Effects are rate-limited; repeated gem collections are allowed faster than other events. Muted and paused instances suppress effects. For a complete result jingle, play `win` or `lose` before pausing, or leave the result screen unpaused until the short effect finishes.

## Lifecycle and verification

- One AudioContext per instance, one 25 ms look-ahead scheduler, and at most 72 concurrent source voices.
- A suspended browser context stops the scheduler. Resuming from a gesture schedules from the current clock rather than trying to play missed notes.
- Pause, mute and stop cancel the scheduler and stop/disconnect all tracked voices, including future scheduled notes.
- A theme change fades old active music notes for 90 ms and cancels its future notes. New notes begin without overlapping long soundtracks.
- Short gain envelopes, a modest default master gain and a dynamics compressor bound the mix. Effects may replace a music voice under artificial overload rather than growing the voice count.
- Node syntax validation passed. Web Audio lifecycle mocks simulated 80 seconds per theme (640 seconds total), all fifteen effects, idempotent theme selection, concurrent unlock, theme selection before unlock, pause/resume, browser suspension, muting, stop/restart and high event density.
- Normal simulated peaks were 19–24 voices. The 72-voice cap held under event-spam stress. Exactly one context was created, and there were no remaining scheduler timers or source voices after pause.
- These structural checks do not replace listening on a physical device. Browser gesture policy, speaker response and device volume still affect playback.
