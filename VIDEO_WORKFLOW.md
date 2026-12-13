# Video workflow

This checklist is the video-making strategy. Edit this file to change how videos are made.

**How to use it**
- Read this file fresh at the start of every video.
- Format: vertical reel, 1080×1920.
- Input: a pending request from the dashboard (`/dashboard/videos`). It gives the script, language and audio. List them with `node automation/video/requests.mjs list`.
- Run the phases in order. Copy the checklist into `reel/<video-name>/CHECKLIST.md` and tick each item as it is done.
- Do not stop for script approval. Go straight from phase 1 to phase 2.

## Phase 1: Transcript and audio analysis

- [ ] Extract the context of the script.
- [ ] Check the hook. If it is not perfect, change it to a more effective one.
- [ ] Write a new transcript from the idea of the input transcript, emphasising the important keywords. Keep it in the request's language.
- [ ] Use the audio or voice named in the request. If the supplied audio file is a finished voiceover, the captions follow its words, so do not rewrite what it says.
- [ ] Plan the captions and finish **all typography analysis in this phase**: which keywords to show, which to force, and which to make bold or recolour.
- [ ] Select every sound effect and music track the video will use, and the moment each one plays.
- [ ] Save reusable sound effects in `reel/global-assets/sfx/` and take from there first.
- [ ] Check facts: no invented numbers, claims, quotes or testimonials.

## Phase 2: Video-making analysis

- [ ] List every important asset the video may need.
- [ ] Keep a global asset folder (`reel/global-assets/`) and store all reusable assets there.
- [ ] List every moving object the video may need.
- [ ] Decide how to make the video more interactive.
- [ ] List the everyday things people use that relate to the script. Collect them in the video's local asset folder (`reel/<video-name>/assets/`), taking them from the global folder when available.
- [ ] Keep the global folder updated with reusable assets.
- [ ] Use only assets and audio we are licensed to use, and note each source.
- [ ] Write a simple production plan with a global context (like the index page of a book), in explainer-video style.
- [ ] Make the video plan read like storytelling.

## Phase 3: Video production

- [ ] Leave very little blank space on the right and bottom of the canvas. No large empty areas.
- [ ] Fill the whole canvas with background and motion, but keep captions and key objects in the safe area: x 60–960, y 220–1500. Reel buttons and descriptions cover the rest.
- [ ] Build the video according to the plan.
- [ ] Keep the video in constant motion. The picture must never look paused while audio plays: no still frame of 1 second or more.
- [ ] Put movement and words on screen in the first 0.5 seconds.
- [ ] Run captions in time with the audio. Each word appears 100 ms before it is spoken.
- [ ] Keep the voice clearly louder than music and effects.
- [ ] Where the video needs them, add effects: buzz (panic), shake (panic), red light (warning). Never more than 3 flashes a second.

## Phase 4: Conclusion

- [ ] Recheck the rendered video and confirm every rule above is met.
- [ ] Test for still frames; this must report nothing: `ffmpeg -i out.mp4 -vf freezedetect=n=-60dB:d=1 -map 0:v -f null -`
- [ ] Rate the video out of 10, 2 points each:
  - Hook: stops the scroll in the first 2 seconds.
  - Captions: readable, correctly emphasised, in time.
  - Story and visuals: clear without sound, assets match the script.
  - Motion and layout: never looks paused, no large blank areas, inside the safe area.
  - Audio: clear voice, effects and music support the story.
- [ ] If any item above is unmet, the score cannot be above 8.
- [ ] If the score is 9 or lower, fix the weakest parts and rate again (up to 3 rounds).
- [ ] Mark a video rated above 9 as **Claude verified** (the dashboard does this from the score). Never raise a score just to pass.
- [ ] Record the score and notes in the dashboard: `node automation/video/requests.mjs rate <id> <score> "<notes>" [videoUrl]`
- [ ] After posting, add views and average watch time in the dashboard. Before the next video, read past results and apply what worked.
