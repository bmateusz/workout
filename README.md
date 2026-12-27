# 45/15 interval timer

A single-file workout interval timer. The screen floods red for work and teal for rest, with huge numerals designed to be readable across a room or on a TV. It includes sound cues, a pause/resume/skip/reset footer, and screen wake lock while running.

## Usage

Open `index.html` in a browser. No build step or server is needed.

Use `Space` to start or pause. The durations default to 45 seconds of work and 15 seconds of rest.

Pick **Settings** in the top corner (next to the sound toggle) to change the work and rest times, in whole seconds from 1 to 99999. Changes apply right away and the address bar is updated to match:

```text
index.html?work=40&rest=20
```

So bookmarking the page keeps your setup, and you can also open such a URL directly. If an interval is already running, the new durations start from the next phase. Missing or invalid values in the URL fall back to the defaults (45/15).
