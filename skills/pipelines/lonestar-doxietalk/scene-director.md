# Scene Director - Lone Star Doxie Talk Pipeline

## When To Use
Use at Stage 3 (`scene_plan`) to map the visual storyboard, segment timings, card transitions, and audio ducking.

## Scene Architecture
1. **Scene 1: Host Monologue Plate:** Charlie on-camera at studio desk. Lower-third: episode title & CTDR badge.
2. **Scene 2: Happy Tails Montage:** Remotion motion graphics reel. Each dog receives an animated card with photo, name, adoption month, and CTDR watermark.
3. **Scene 3: Available Dogs Spotlight ("Waiting Hearts"):** Remotion composition (`remotion-composer/src/WaitingHearts.tsx`, 1920×1080 @ 30fps). Internally tracked as *Available Dogs*; branded on-screen as **"Waiting Hearts"** (*"Rescued hearts awaiting their forever home"*):
   - **Intro Card:** Centered `LoneStar_DoxieTalk_Logo.png` (`310px` height) and `ctdr.png` (`270px` height) above the title, subtitle, and seasonal adoption banner.
   - **Individual Dog Spotlights:** Synced to `[pause][pause]` timestamps (`ffmpeg silencedetect`). Cycles through each dog's main profile photo + 1–3 `extra_images` with blurred backdrops, adopter health/behavioral notes, and a side-by-side `"Bonded Pair • Adopt Together"` layout for bonded pairs.
   - **End-of-Segment 5-Slot Wrap-Up Montage:** 3+2 16:9 grid with explicit row heights (`400px` per row, `minHeight: 0`, `overflow: hidden`) so all 5 profile cards fit simultaneously with zero bottom cutoff, using ONLY each dog's main profile photo (`local_image`) and pairing bonded dogs side-by-side in their slot.
4. **Scene 4: Optional Cutaway / Sketch / Memorial:** Transition to custom video (e.g. Charlie in dressing room) or solemn memorial photo sequence.
5. **Scene 5: Episode Conclusion Plate:** Return to Charlie at studio desk for recap and call-to-action.
6. **Scene 6: Outro Card:** Full-screen CTDR website (`ctdr.org`), donation QR code, and social links.

## Audio & Music Planning
* **Music Stem:** Warm acoustic guitar track from library.
* **Ducking:** -18dB under speech with 0.5s fade ramps. Full volume on segment transitions.

## Gate Reminder
Gated on human approval (`human_approval_default: true`). Checkpoint as `awaiting_human`, present scene layout, and pause for approval.
