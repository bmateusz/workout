# 45/15 interval timer

A single-file workout interval timer. The screen floods red for work and teal for rest, with huge numerals designed to be readable across a room or on a TV. It includes sound cues, a pause/resume/skip/reset footer, and screen wake lock while running.

## Usage

Open `index.html` in a browser. No build step or server is needed.

Use `Space` to start or pause. The durations default to 45 seconds of work and 15 seconds of rest.

Pick **Settings** in the top corner to switch sound on or off and to change the work and rest times, in whole seconds from 1 to 99999. Changes apply right away, are saved in local storage, and update the address bar to match:

```text
index.html?work=40&rest=20
```

So bookmarking the page keeps your setup, and an installed app remembers it between launches. You can also open such a URL directly. If an interval is already running, the new durations start from the next phase. Missing or invalid values in the URL fall back to the saved settings, or the defaults (45/15).

## Install as an app

When served over HTTPS (or from localhost), the page can be installed as a PWA. On Android Chrome use **Install app**; on iPhone Safari use **Share → Add to Home Screen**. It opens full screen and works offline once installed.
