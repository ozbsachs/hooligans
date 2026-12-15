# Tailwind Post · Parcel Drop and Interest

Open index.html in a browser. This local demo uses play money. Space or the spin button starts a spin. Tap the reels to stop, tap a count to see the final value, then tap to continue. The lightning bolt cycles normal, turbo and super turbo. The H opens the 100× Night Mail buy when Priority Dispatch is off. The speaker controls both music and effects. Sound starts on the first gesture.

## What to watch for

- **Night Mail — Parcel Drop.** Each of ten spins delivers one to three stamped wilds. A line containing 2× and 5× stamps pays 7× its line award. The route fills at 3, 6 and 9 stamps. Each checkpoint adds two spins and raises the minimum for future deliveries from 2× to 3×, then 5×, then 10×. The map has three upgrades, so the longest route is 16 spins. The round cap can end it earlier.
- **Locked Hold — Interest.** Every wild locks at 1× and earns another 1× on each later spin it stays. A wild locked on spin one reaches 8× on spin eight. Locked values on the same line add together. A coin tick accompanies the change.
- **Maximum.** The 5,000× cap applies to the full round, including the triggering spin. A full screen of 20 pocket airships also awards the maximum. A capped feature win displays the remaining credit for that spin. The final feature total excludes the already credited trigger.
- **Line wins.** Only the winning sprites brighten and pop. The well and surrounding cells keep their colour. The gold line traces the winning path. Multiple lines cycle after the first sweep. On a two-ticket outcome the weighted off-window sample may briefly reveal a ticket beyond the top or bottom edge. It is outside the result and cannot score.
- **Presentation.** Nice starts at 5×, Big at 20×, Mega at 50×, Epic at 100× and Max at the cap. The winged plaque unfolds, the shower gains envelopes and coins, Mega adds impact shake, Epic adds a star arch, and Max adds a pair of airships. The host reacts to premium landings, anticipation, wins and large wins. Wind, clouds, passing traffic, lanterns and vault dust run on independent clocks.
- **Music.** The 144 BPM bed uses a five-note D–F♯–A–B–A hook. The logo, bonus cue and win stingers reuse it. Reel starts, stops, lane risers, heartbeat, drop impacts, locked wilds and counts respond to the phase clock. No audio files are needed to play.

## Reproducible review

Open the local index with one of these query strings and press Space. These are test fixtures and do not measure win frequency.

| Query | First spin |
| --- | --- |
| ?nosplash=1&seed=5 | Ordinary lines |
| ?nosplash=1&force=tease&seed=1 | Two tickets plus an adjacent strip ticket |
| ?nosplash=1&force=nice&seed=43 | Nice |
| ?nosplash=1&force=big&seed=128 | Big |
| ?nosplash=1&force=mega&seed=94 | Mega |
| ?nosplash=1&force=epic&seed=37 | Epic |
| ?nosplash=1&force=max&seed=1 | Full-screen maximum |
| ?nosplash=1&force=bonus&seed=33 | Parcel Drop and all three checkpoints |
| ?nosplash=1&force=hidden&seed=203 | Interest with three first-spin locks |

Append &mute=1 for silence, &reduce=1 for reduced motion or &debug=1 for layout bounds. The system reduced motion preference also works. The film captures the browser renderer with seeded demonstrations and synchronized Web Audio. Middle free spins are trimmed to keep the reel short. The film is separate from the playable archive.

## Retention review

The nearest comparison in the local Valkyrie rules notes is Waylanders Forge. Its Raining Wilds and Forge Spins use random wilds and a collection bar that upgrades symbols. Tailwind Post instead upgrades the minimum value of future airship deliveries, while the second route rewards the age of individual locked wilds. The local hot sheet has limited rules coverage. This comparison cannot establish market-wide exclusivity or actual player retention.

The rough in-house simulation recorded 40.75% of paid value from plain lines, 1.40% from tickets, 52.64% from Night Mail and 5.21% from Locked Hold over one million base rounds. Observed demo returns were 94.26% base, 93.50% with ante and 96.53% on buys. The sample included no natural 5,000× hits. The forced maximum and near-cap cases were checked separately. These are provisional results for Claude's math pass.

## Local build and evidence

- index.html loads the local font, assets, motion/engine/config.js, motion/engine/math.js and the motion modules. The engine owns outcome generation and settlement. The animation clock can change speed or skip without changing a grid or award.
- motion/game.js is the assembled controller. motion/reels.js owns the strip and symbol rendering, motion/host.js owns the character and environment, motion/awards.js owns the tiers, and motion/sound.js owns Web Audio. The development folder retains source fragments and motion/assemble.py. No build step is required to play.
- proof/checks.json records 48 Chromium test cases, layout checks, skips, feature counters and settlements. proof/math-check.json records 276 replay checks and the demo simulation. proof/check-win-mask.js covers 168 frames. There were no missing images or browser errors in the final matrix.
- proof/d-proof.jpg and proof/p-proof.jpg are desktop and phone contact sheets. The individual screenshots include line sweeps, count-ups, final awards, route progress, interest and reveals. proof/film-contact.jpg is the film overview. proof/show.py, proof/verify.py and proof/film.py reproduce these reviews in the development folder.
- The five viewport sizes were 1920×1080, 1366×768, 844×390, 390×844 and 360×640. A real-time 1280×720 headless Chrome sample measured 4.2 ms median and 8.4 ms 95th percentile between frame callbacks. These timings do not establish performance on physical phones.

No production math certification, deployment, remote testing or real-money integration. This pass lives only in 70-test-slot.

