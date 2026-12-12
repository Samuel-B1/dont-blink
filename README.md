# DON'T BLINK

A small 3D horror game for the browser that you control with your eyes.

A creature stalks you through a dark maze. It can only move when you aren't looking at it. Your webcam tracks your eyes: the flashlight follows where you look, and when you blink, the creature rushes at you. The longer you keep your eyes open, the darker the world gets: your view closes in and a ringing builds, until you choose to blink. When it can't be seen, it may also climb up and crawl along the ceiling, so look up. Collect the 4 cold lights, then find the exit.

Not every light is real. One decoy, placed somewhere new each game, glows a slightly different shade of blue. Pick it up and over 3 seconds it turns into a second creature of the same colour, right where the light was. It hunts you by the same rules as the first, but more slowly, and after 10 seconds it sinks back into the floor.

## Play

**Play it online: https://samuel-b1.github.io/dont-blink/**

Open the link in Chrome, click **Play with eye tracking** and allow the camera. Nothing to install; the site is served over HTTPS, so the webcam works.

### Running it locally (for development)

The whole game is one file, `index.html`. Serve the folder and open it in Chrome; browsers only allow the webcam on `localhost` or HTTPS:

```
python -m http.server 8777
```

Then go to http://localhost:8777/ and click **Play with eye tracking**.

**Controls:** WASD to move, Shift to run, mouse to look (click to lock the mouse), **C** to recalibrate, **G** to switch the deep gaze model on or off. Without a webcam, hold Space to close your eyes. Hold **Q** to read the map if you're playing without a webcam.

## Nights

Every game is a run of nights. Each night is a **new random maze**, with the lights, the exit and the creatures in new places. Escape, and the next night is worse: more creatures come out, and the main creature gets a little faster. Die, and you start again from night 1.

- **Night 1:** the creature, the mouse, and one of the walker, the crawler or the grinner, chosen at random.
- **Night 2:** two of them. **Night 3 and later:** all three.
- **Encounters are semi-rare.** The walker, the crawler and the grinner roam: each turns up now and then, stays for under a minute, then leaves for a few minutes. They only leave when you're out of reach. The main creature also wanders off for a minute or two at a time. Sounds fade out about 14 m away, so anything you hear is close.
- **Score:** each night you survive scores up to 2000 points, minus time taken and blinks. Your run total adds up until you die, and your best run is saved in the browser.


- **The creature** only moves when you aren't looking at it, and rushes you when you blink. It can climb onto the ceiling.
- **The walker** is nothing but footsteps. You can't see it, only hear it, and spot its wet footprints where your light falls. It's slower than you. If it reaches you, it walks straight through you and you're blind for a few seconds, which is when the creature comes for you.
- **The crawler** lives flat against the walls and follows you, ticking. It can only reach you if you **stand still** for a few seconds: then it peels off the wall and lunges. Keep moving, or freeze it with your gaze.
- **The grinner** is impossibly tall and thin, with a pale face and a smile full of far too many teeth. It's the opposite of the creature: it only moves **while you look at it**, and then it's fast, jerking toward you while its mouth opens wider. The first time you see it, a jump scare hits, then pounding drums and frantic violins play for as long as it's coming for you. Look away, or blink, and it stops; the music dies away a few seconds later. Ignore it for long enough and it will be standing somewhere else.
- **The mouse** is completely harmless. Every step it takes sounds like thunder.
- **Noises:** doors slam, things scratch and giggle, someone breathes right behind you, footsteps run past, and sometimes your own footsteps are copied a moment later. None of it is real.

**The creature wanders off:** now and then, when you aren't looking and it's not close, it sinks into the floor and is gone for 8 to 22 seconds, then comes back somewhere far away. You won't know when it's gone.

**Pausing:** the game pauses whenever you leave it: press Esc, switch tab or window, or minimise. Everything freezes, the creatures included, and the sound stops. Click to carry on.

**Performance:** the game runs at a steady 30 frames per second, rendering at one pixel per screen pixel with a half-resolution glow.

**Hallucinations:** rarely (at most twice a night, often not at all), a shadowy figure appears at the very edge of your vision. They are only ever half visible, and only far from where your eyes point: as soon as your gaze drifts toward one, it shifts (steps aside, tips over, turns away or sinks) and is gone with a whisper. You can never look straight at one.

**Finding the lights with your eyes:** your flashlight turns colder (bluer) when your eyes point toward the nearest cold light, even through walls. Keep your eyes shut for about half a second and a blue glow on the inside of your eyelids shows which way it is, with a faint chime from there. Closing your eyes lets the creature move, so every hint costs you. Once you have all four lights, both hints point to the exit in red.

**Mini map:** the bottom-left corner holds a map that only shows where you've already been, plus any lights you've passed. It's nearly invisible until you look straight at it (without a camera, hold M or Q; a small label above the map reminds you), then stays readable for about 2.5 seconds after you look away. And since your eyes aim the flashlight, reading it points your light away from whatever is coming.

## How the eye tracking works

- **Face zoom:** the game finds your face in the webcam image, crops in on it, and keeps following it as you move.
- **Landmarks:** [MediaPipe Face Landmarker](https://developers.google.com/mediapipe/solutions/vision/face_landmarker) finds 478 points on your face, including your irises, plus your head rotation and blinks.
- **3D gaze model:** each frame, the game works out where your eyes are in 3D, how your head is turned, and where your irises point. It then calculates where that line of sight hits the screen.
- **Deep gaze model:** [L2CS-Net](https://github.com/Ahmednull/L2CS-Net), a neural network trained to estimate gaze direction from a face image, runs through [LiteRT.js](https://ai.google.dev/edge/litert/web). During calibration it runs on your graphics chip, several times a second. During play it runs on the CPU in a background thread (`l2cs-worker.js`) so it never stalls the game, giving a reading about every 1.5 seconds. It corrects the overall direction, and the fast iris tracker provides smooth movement between its readings. It needs a browser with WebGPU (current Chrome or Edge) and a one-time 48 MB download, cached afterwards. Without WebGPU the game uses the iris tracker alone.
- **Calibration:** you follow a grid of dots, then a few more dots from three head positions. This teaches the model your eyes, your screen size, your webcam's field of view and which way your head rotation is reported, so the aim holds when you move your head.

Everything runs in the browser, and no video leaves your computer. Three.js and MediaPipe load from public CDNs.

## Licences

The game's own code is in this repository. The deep gaze model is the [LiteRT conversion of L2CS-Net](https://huggingface.co/litert-community/L2CS-Gaze360-LiteRT) (MIT-licensed code). It was trained on the Gaze360 dataset, whose terms exclude commercial use of models trained on it, so this game must stay non-commercial while it uses that model.

## Aarchi mode

For our friend. Press **Aarchi mode** on the start screen (or add `?aarchi` to the address to use it with eye tracking). You spawn in, wobble nervously, spin down with a slide whistle and bounce to a stop at about knee height, then play the whole night from down there, with quick little footsteps and the occasional unhelpful remark.

## Testing

For now, night 1 always brings the Grinner, for testing (`TEST_GRINNER_NIGHT1` in `index.html`; set it to `false` for a random creature).

Add `?with=` to the address to choose tonight's creatures, for example `?with=grinner` or `?with=walker,crawler`. Add `?debug` to expose some game objects as `window.__dbg` in the browser console.
