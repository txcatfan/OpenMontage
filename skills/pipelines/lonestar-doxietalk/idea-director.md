# Idea Director - Lone Star Doxie Talk Pipeline

## When To Use
Use at Stage 1 (`idea`) when planning a monthly episode of Lone Star Doxie Talk or a standalone Happy Tails adoption special.

## Process
1. **Identify Episode Theme & Month:** Confirm the episode title, month, and primary news focus (e.g. foster recruitment, upcoming CTDR gala or adoption day, senior dachshund care).
2. **Ingest Adopted & Available Dog Rosters:** 
   - Verify the list of adopted dogs, photos on disk, and bios/personality notes for the Happy Tails segment.
   - For Available Dogs spotlight segments, extract dogs from CTDR (`https://www.ctdr.org/animals/browse?status=Available`, paginating `?Page=2&Status=Available`, etc., as needed).
   - **Central Dog Highlight Ledger (`assets/lonestar-doxietalk/available_dogs_ledger.json`):** Always check the ledger before selecting the 5 spotlight dogs. Keyed by `animal_id`, it tracks which episode(s) each dog was featured in. Prioritize dogs with `0` prior highlights, and never repeat a dog within `cooldown_episodes` (default `2` episodes). Once the episode's spotlight is approved, record the newly featured `animal_id`s in the ledger.
   - **Bonded Pair Protocol:** If any available dog's description indicates they are part of a bonded pair (e.g., "bonded", "bonded pair", "must be adopted together", "package deal"), identify the partner's name and search `https://www.ctdr.org/animals/search_process?type=simple&searchtext=<DOG_NAME>`. Drill down to their `detail_url` to collect both photos and concatenate their bios. Ensure both dogs are featured together in the video spotlight and wrap-up collage.
3. **Determine Optional Segments:**
   - Rainbow Bridge memorial tribute
   - Seasonal comedy sketch / cutaway (e.g. costume try-on)
4. **Confirm Host Portrait:** Verify whether standard (`charlie_podcast_host_16x9.png`) or seasonal portrait is used.
5. **Produce Brief Artifact:** Write schema-valid `brief.json` and initialize `decision_log.json`.

## Gate Reminder
Gated on human approval (`human_approval_default: true`). Checkpoint as `awaiting_human`, present the summary, and pause for approval.
