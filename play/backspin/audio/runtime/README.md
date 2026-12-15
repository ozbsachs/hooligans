# BACKSPIN audio for the local playable

The game uses three eight-bar cuts of [BACKSPIN Rooftop Frequency, 1:49](https://suno.com/song/fcedbfcc-0d98-48e2-8370-19bcb98d0a3c). All three hold 120 BPM. The full-length master contains spoken DJ interludes. The selected sections of music leave those out.

## Sources and usage

- Suno v6.1 generated two versions in a single request. The other [1:18 version](https://suno.com/song/60ee7bd4-48e0-490b-8b48-759225dcb052) was left unused. Oz authorized one song unlock. The 1:49 version unlocked once on December 15, 2026. Its MP3 and WAV came from that single unlock. The generation screen did not show an exact Suno generation credit debit. No additional subscription or purchase was made during the session.
- The source WAV is `suno-original.wav`. The MP3 was the initial audition copy. Only the edited loops go into the game. Neither full song is part of the player bundle.
- ElevenLabs Sound Effects v3 generated one batch of stylus scratches and one of cassette foley. The displayed balance fell from 87,835 to 87,765, a total of 70 credits. Each batch had been estimated at 36 credits. We used take 1 of each batch. The uncut sources are `eleven-scratch.wav` and `eleven-tape.mp3`.
- Original synthesis in `../source/compose.py` supplies the four-note station call, five pitched reel latches and the final chord. The earlier 26-second composition in `../BACKSPIN.mp3` is also the fallback for any individual music loop that fails to decode. The video uses the revised `trailer.wav` inside this folder.
- This package is for local review. Commercial distribution rights and Engine playback have not been verified.

### Generation directions

Suno, with the lyrics field empty

> Instrumental electro funk breakbeat club tool. Strict constant 120 BPM, 4/4, F sharp minor. A rooftop pirate radio party above a city at blue hour. Bold cheeky four note FM pluck hook F# A C# B, swinging syncopation, fat clean bouncy sub, tight punchy kicks and crunchy layered claps, groovy shuffled hats, sparse brass synth stabs. Start directly on the downbeat. First eight bars steady groove, then a short DJ record pullback and an explosive eight bar double time break with the same motif, same tempo. Distinct clear transients, clean mix, modern arcade energy, warm and slick. No vocals, speech, chanting, or DJ tags.

ElevenLabs, 2.6 seconds requested, 30% prompt influence, looping off

> Dry isolated DJ turntable record scratch. A punchy forward and backward vinyl chirp, a short pause, then a fast dramatic full platter backspin slowing down to a low rubbery stop. Close vivid stylus friction, professional battle DJ foley. No music, voice, beat, ambience or reverb.

> A chunky 1990s cassette deck mechanism, close dry isolated studio sound. A solid plastic cassette slams into its slot with a satisfying double clack. Brief motorized tape rewind rising in pitch then an abrupt spring-loaded mechanical stop click. Powerful tactile game sound, no music, speech or background noise.

## Timing and runtime

| Track | Suno bar starts, seconds | Measured BPM before editing | Game use |
|---|---|---:|---|
| base.mp3 | 92.199 to 107.336 | 126.842 | Main board |
| fast.mp3 | 30.519 to 45.733 | 126.200 | Soundcheck and Double Drop |
| hidden.mp3 | 60.933 to 76.105 | 126.549 | Lost Tape |

Each MP3 includes a half-second handle at each end. Web Audio reads the middle 16 seconds and blends the final 18 ms into the preceding pickup. The resulting duration is exactly 32 beats. Rubber Band stretches the original music without deliberately transposing it. A separate alignment pass corrects bar drift. The strongest high-frequency transient in a 31 ms window on either side of each expected beat was typically 1 ms away, measured by median absolute distance over 32 beats per cut. Individual offbeat fills reached 30 ms. See `timing.json` for each measurement. This is a measure of the music itself. Browser output latency varies by device.

- `scratch.wav` is an 850 ms edit, with its rate matched to each scratch, wind and reverse scene. `tape.wav` is a 610 ms edit, also matched to the lock scene's duration. Reel latches pan from left to right. Anticipation uses a filtered riser and a two-part heartbeat. The cancel cue stops pending effects and restores the music.
- `trailer.wav` runs 26.0 seconds in stereo at 48 kHz, 24-bit. The opening call leads to the main bed at 2 seconds. Scratch starts at 3.5 seconds, tape at 7.1 seconds and five latches from 10.5 to 12.5 seconds. The mix stops at 13.75 seconds and returns at 14 seconds. The final hit starts at 24 seconds.
- The local page loads `audio/runtime/bank.js` only after a user gesture. For a single HTML file, inline the bank before `motion/sound.js`. The keys of `window.BACKSPIN_AUDIO` are relative to the game root. They are `audio/BACKSPIN.mp3`, `audio/cues/lock-1.wav` through `lock-5.wav`, and `audio/runtime/` followed by `base.mp3`, `fast.mp3`, `hidden.mp3`, `scratch.wav` or `tape.wav`. All eleven files are embedded as data URLs for offline decoding.
- Rebuild with Python, NumPy, SciPy, SoundFile and FFmpeg with Rubber Band. Run `build-bank.py` to prepare the two sound effects, `arrange.py` for the musical edits and trailer, then `build-bank.py` again to package the updated files. Retain the included loop files for the first packaging pass.
- `../../proof/sound-check.cjs` verifies the embedded bytes, both local loading paths, browser gesture gate, cue dispatch, decoded loop lengths, mute and restore, and the absence of console errors in an offline headless Chrome test fixture. See `../../proof/sound-check.json`. The reference arrangement was auditioned in mono. Live stereo, device speaker balance and real phone testing remain open.

