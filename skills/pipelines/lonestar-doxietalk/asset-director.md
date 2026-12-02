# Asset Director - Lone Star Doxie Talk Pipeline

## When To Use
Use at Stage 4 (`assets`) to synthesize voiceovers, render host avatar video, and format dog adoption photography.

## Asset Generation Workflows

### 1. Narration Audio (TTS)
* **Provider:** ElevenLabs (`elevenlabs_tts`)
* **Voice ID:** `CHARLIE_VOICE_ID=GdPqjbdsuwHYqzHrC45c`
* **Model ID:** `eleven_v4` (MANDATORY for Charlie)
* **Stability:** `0.5` (50% - MANDATORY setting)
* **Similarity Boost:** `0.75` (75% - MANDATORY setting)
* **Output Tracks:**
  - `assets/audio/monologue_audio.mp3`
  - `assets/audio/happy_tails_audio.mp3`
  - `assets/audio/conclusion_audio.mp3`

### 2. Host Avatar Video
* **Default Lip-Sync Endpoint:** `fal-ai/kling-video/ai-avatar/v2/standard` (via fal.ai, unless otherwise specified)
* **Provider / Alternatives:** Kling AI Avatar (`fal-ai/kling-video/ai-avatar/v2/standard` default; `kling_official_video` / `kling_avatar` if direct Kling API is configured) or Seedance 2.5 (`seedance_video`)
* **Base Image:** `charlie_podcast_host_16x9.png` (or seasonal variant such as `charlie_podcast_host_16x9_XMAS.png`)
* **Outputs:**
  - `assets/video/host_intro.mp4`
  - `assets/video/host_conclusion.mp4`

### 3. Happy Tails & Available Dog Photography
* **Ingest:** Collect dog photos into `assets/images/happy_tails/` or `assets/images/available_dogs/`.
* **Additional ("Other Pictures") for Available Dogs:** When scraping a dog's CTDR detail page, download **1–3 additional photos** (`extra_images`) alongside the main profile picture (`local_image`). Cycle through the main photo + extra photos during that dog's individual bio segment, and use the **main profile picture** for the end-of-segment 5-dog montage.
* **Framing:** Center subjects, crop to 16:9 card aspect or composite with blurred backdrops for vertical photos.
* **Bonded Pairs:** For bonded pairs, create a dual side-by-side composite presentation showing both dogs with distinct name tags and "Bonded Pair • Adopt Together" badges.
* **Available Dogs Wrap-Up Montage ("Waiting Hearts"):** Rendered inside `WaitingHearts.tsx` as a 5-slot 3+2 16:9 grid (`1920×1080`) using ONLY each dog's main profile picture (`local_image`). If a featured slot is a bonded pair, feature both dogs side-by-side within that slot container with a `"Bonded Pair"` badge.

### 4. Background Music
* Check `music_library/` for warm acoustic folk/country guitar tracks.

## Gate Reminder
Gated on human approval (`human_approval_default: true`). Checkpoint as `awaiting_human`, present assets list and audio samples, and pause for approval.
