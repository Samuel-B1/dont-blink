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

## What's down there

- **The creature** only moves when you aren't looking at it, and rushes you when you blink. It can climb onto the ceiling.
- **The walker** is nothing but footsteps. You can't see it, only hear it, and spot its wet footprints where your light falls. It's slower than you. If it reaches you, it walks straight through you and you're blind for a few seconds, which is when the creature comes for you.
- **The crawler** lives flat against the walls and follows you, ticking. It can only reach you if you **stand still** for a few seconds: then it peels off the wall and lunges. Keep moving, or freeze it with your gaze.
- **The mouse** is completely harmless. Every step it takes sounds like thunder.
- **Noises:** doors slam, things scratch and giggle, someone breathes right behind you, footsteps run past, and sometimes your own footsteps are copied a moment later. None of it is real.

**Mini map:** the bottom-left corner holds a map that only shows where you've already been, plus any lights you've passed. It's nearly invisible until you look straight at it, and since your eyes aim the flashlight, reading it points your light away from whatever is coming.

## How the eye tracking works

- **Face zoom:** the game finds your face in the webcam image, crops in on it, and keeps following it as you move.
- **Landmarks:** [MediaPipe Face Landmarker](https://developers.google.com/mediapipe/solutions/vision/face_landmarker) finds 478 points on your face, including your irises, plus your head rotation and blinks.
- **3D gaze model:** each frame, the game works out where your eyes are in 3D, how your head is turned, and where your irises point. It then calculates where that line of sight hits the screen.
- **Deep gaze model:** [L2CS-Net](https://github.com/Ahmednull/L2CS-Net), a neural network trained to estimate gaze direction from a face image, runs through [LiteRT.js](https://ai.google.dev/edge/litert/web). During calibration it runs on your graphics chip, several times a second. During play it runs on the CPU in a background thread (`l2cs-worker.js`) so it never stalls the game, giving a reading about every 1.5 seconds. It corrects the overall direction, and the fast iris tracker provides smooth movement between its readings. It needs a browser with WebGPU (current Chrome or Edge) and a one-time 48 MB download, cached afterwards. Without WebGPU the game uses the iris tracker alone.
- **Calibration:** you follow a grid of dots, then a few more dots from three head positions. This teaches the model your eyes, your screen size, your webcam's field of view and which way your head rotation is reported, so the aim holds when you move your head.

Everything runs in the browser, and no video leaves your computer. Three.js and MediaPipe load from public CDNs.

## Licences

The game's own code is in this repository. The deep gaze model is the [LiteRT conversion of L2CS-Net](https://huggingface.co/litert-community/L2CS-Gaze360-LiteRT) (MIT-licensed code). It was trained on the Gaze360 dataset, whose terms exclude commercial use of models trained on it, so this game must stay non-commercial while it uses that model.
