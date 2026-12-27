# 45/15 interval timer

A single-file workout interval timer. The screen floods red for work and teal for rest, with huge numerals designed to be readable across a room or on a TV. It includes sound cues, a pause/resume/skip/reset footer, and screen wake lock while running.

## Usage

Open `index.html` in a browser. No build step or server is needed.

Use `Space` to start or pause. The durations default to 45 seconds of work and 15 seconds of rest. Set your own with the URL, in whole seconds from 1 to 99999:

```text
index.html?work=40&rest=20
```

Missing or invalid values fall back to the defaults (45/15).
