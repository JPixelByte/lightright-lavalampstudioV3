# 💄✨ Light Right — Lava Lamp Studio

🚨📢IMPORTANT NOTE:
The Fluid Dynamic Effects- Fluid Effects is not complete. 
Handoff: Fluid Toggle and Remaining Fluid Effects
Current status
The Aquarium Simulation is done and renders inside the lava-lamp using the app’s left, right, bodyTop, and bodyBottom bounds.
The Fluid Effects grid is currently visible, but after clicking another effect it disappears and cannot be reopened.

The Fluid sound control is also unavailable.
A likely cause is that activeCategory and syncControls() handle "cosmic" and "earth" but not "fluid". This is a hypothesis, not confirmed; the relevant code hasn’t been reviewed yet.
Next task: fix the Fluid toggle
Inspect only the relevant snippets—not the whole file:

activeCategory state declaration
Fluid switch markup/creation and click handler
syncControls()
Fluid sound-toggle handler
A working Cosmic or Earth switch handler for comparison
The Fluid switch should activate/deactivate the Fluid category, and syncControls() should show the Fluid grid and sound control when that category is active. Clicking another category may hide the Fluid grid, but the Fluid switch must still be able to reopen it.

Second stage: Fluid Dynamic Simulation section
The section will contain Aquarium Simulation | Wave Splash | Fluid Simulation.

🌊Wave Splash
The full project folder and files are available.
Preferred outcome: run it inside the lava-lamp with its existing PaperJS mouse interaction.
If that isn’t practical, try it as a background-page effect, like the existing motion backgrounds, without disrupting existing page DOM elements.
The current lavalamp-wave.html has a click event that redirects viewers to lavalamp.html. It sometimes fires unintentionally and reloads the water wave. Prevent that behavior; navigation should not happen from an accidental/general click.

If neither integration option works reliably, loading the wave on its own page is an acceptable fallback.
💦Fluid Simulation
The full project folder and files are available.
Explore the same integration options as Wave Splash.
The simulation itself should appear inside the lava-lamp, if feasible, while its complex dat.gui controls remain outside the lamp.

End of: IMPORTANT NOTE


A highly customizable, sophisticated digital lava-lamp to make your screen feel more mellow. 🟣🫧  
Choose a lamp shape, tune the colors and motion, add playful dock graphics to the lamp, and listen to your own music.

> **🚧 Still in progress:** This project is actively being polished. The look and behavior may change as the lamp continues to evolve.

`test.html` is the primary page used for current testing. `lavalamp.html`, `index.html`, and `custom-lavalamp.html` share its lamp outline, Physics Simulation, Plasma/Lightning controls, and mode-specific custom moods.

## 🌟 What you can do

- **Shape your lamp** — choose Classic, Tall, Round, or Tapered.
- **Set the size** — switch between Small, Medium, and Large, or enter fullscreen.
- **See a crisp tube outline** — the default lamp outlines each tube style in white in dark mode and black in light mode, matching the Physics Simulation's defined glass edge.
- **Pause the lamp** — use the beveled play/pause button in the base; this controls the lamp animation independently of music playback.
- **Add playful graphics** — select an image in the macOS-style dock to float it inside the lamp. Select the lava-lamp icon to clear those graphics and restore the Classic vessel.
- **Mix your colors** — customize the wax, liquid, and page background.
- **Choose a motion wallpaper** — on laptop and desktop screens, use the four upper-side icons for flowing ribbons, Voronoi cells, Future Splash, or large Candy metaballs. Use the house icon to restore the normal page background. The background color picker takes priority and stops the motion wallpaper. Motion icons are hidden on mobile and tablet screens.
- **Choose a classic-lamp background effect** — open Lamp Studio and enable **Background Effect**, then select Asteroid Belt, Cosmic Explosion, Imploding Magnetar Star, Nighttime Stars, Nebula Array, or Solar Corona Mass Ejection. The master switch uses the same Plasma toggle sound as Enable Special FX. Effects are off at page load and animate inside the classic/default LavaLamp behind the lava; they do not replace or modify the Physics or Plasma/Lightning modes. Their shared code and styling live in `background-effects/`.
- **Toggle size-control visibility** — press **S** when not typing in a field to hide or show the Small, Medium, and Large controls.

### Classic LavaLamp background-effect choices

| Asteroid Belt                                                                                        | Cosmic Explosion                                                                                      | Imploding Magnetar Star                                                                                   |
| ---------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| <img src="background-effects/thumbnails/asteroid-belt.svg" width="44" alt="Asteroid Belt thumbnail"> | <img src="background-effects/thumbnails/cosmic-rays.svg" width="44" alt="Cosmic Explosion thumbnail"> | <img src="background-effects/thumbnails/magnetar.svg" width="44" alt="Imploding Magnetar Star thumbnail"> |

| Nighttime Stars                                                                                      | Nebula Array                                                                                 | Solar Corona Mass Ejection                                                                                       |
| ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| <img src="background-effects/thumbnails/night-stars.svg" width="44" alt="Nighttime Stars thumbnail"> | <img src="background-effects/thumbnails/nebula.svg" width="44" alt="Nebula Array thumbnail"> | <img src="background-effects/thumbnails/solar-corona.svg" width="44" alt="Solar Corona Mass Ejection thumbnail"> |

### Motion wallpaper choices

| Flowing Ribbons                                                                                                         | Voronoi                                                                                                         | Future Splash                                                                                                               | Candy Metaballs                                                                                                            | Reset |
| ----------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ----- |
| <img src="./text/DYNAMIC%20MOTION%20BACKGROUND%20REFERENCE/paperjs-ribbons-thumb.svg" width="44" alt="Flowing Ribbons"> | <img src="./text/DYNAMIC%20MOTION%20BACKGROUND%20REFERENCE/paperjs-voronoi-thumb.svg" width="44" alt="Voronoi"> | <img src="./text/DYNAMIC%20MOTION%20BACKGROUND%20REFERENCE/paperjs-future-splash-thumb.svg" width="44" alt="Future Splash"> | <img src="./text/DYNAMIC%20MOTION%20BACKGROUND%20REFERENCE/paperjs-candycrash-thumb.svg" width="44" alt="Candy Metaballs"> | 🏠    |

- **Tune the motion** — adjust wax amount, blob scale, flow speed, ambient glow, and Physics Goo Strength for visual deformation when wax blobs touch.
- **Find a mood** — try the Aurora, Sunset, and Ocean presets, or generate a new combination.
- **Save your own moods** — name up to three custom moods and keep them in this browser. Apply a saved mood or remove it with its close button.
- **Bring your own soundtrack** — load a local MP3, control playback and volume, drag the expanded or collapsed player for momentum, and keep it within the screen.
- **See the audio-player burst** — hover over the music widget for a large orange particle explosion; its size is consistent in fullscreen and regular mode.
- **Try Physics Simulation** — switch to the isolated Paper.js lava animation from Lamp Studio; the size buttons, studio settings, and base power/play controls work in this mode.
- **Try Special FX** — enable Plasma Ball or Lightning Ball from Lamp Studio. Their streamers and glow respond to mouse or touch movement. The Small, Medium, and Large buttons resize either ball, and the play/pause button on its base pauses or resumes the visual animation. The FX temporarily replaces the active classic or Physics Simulation renderer; disabling FX restores the mode that was active before. Lamp Studio shows controls for the active ball only: streamer color, ambient fill, light intensity, and streamer amount. Save up to 12 separate custom moods for each ball type. While FX is active, use the separate music-note button to toggle its looping sound without changing the ball visuals. Plasma uses the electric-shock sound; Lightning uses the sparks sound.
- **Refresh and water waves** — use the refresh button to reload the page; press Space when focus is not in a control or use the GSAP Developer Tools scrubber to control the water-wave animation.
- **Keyboard shortcuts** — press H to show or hide the GSAP Developer Tools scrubber, and M to show or hide the macOS-style dock.
- **Use the dock on mobile** — swipe its horizontally scrollable icon row.
- **Settle in on mobile** — use the responsive layout and touch-friendly controls.

## 🚀 Open the lamp

No build step or terminal commands are needed.

1. Open `test.html` in a recent desktop or mobile browser.
2. Select the **sliders** button to open Lamp Studio.
3. Pick a shape, color, size, or motion setting and make the lamp your own.
4. Select **Save current mood** to name and save the current wax color, liquid tint, wax amount, blob scale, flow speed, ambient glow, and Physics Goo Strength. Custom moods can be applied or removed from the **Custom moods** section.
5. To add a dock graphic, select one of the artwork icons above the lamp. Select the lava-lamp icon at the start of the dock to clear the graphics and restore the Classic vessel.
6. To play music, select the folder button and choose an MP3 on your device.
7. Hover over the music widget to see its orange particle burst. Enter fullscreen to keep using the same effect at the same size.
8. Open Lamp Studio and enable **Physics Simulation** to try the separate Paper.js renderer. Its mode, styles, and code are kept in `physics-simulation/`; the classic lamp remains available by switching back.
9. Enable **Special FX Mode** to replace the current lamp with the Plasma Ball. Use the size buttons to resize it and its base play/pause button to pause or resume the visual animation. Lamp Studio will show only Plasma settings. Use the second switch to select Lightning Ball and its separate settings and custom moods. Adjust streamer color, ambient fill, light intensity, and streamer amount; select **Save current FX mood** to name a mood, then select a saved mood to apply it or its close button to remove it. Each ball type can have up to 12 moods. Use **Electricity sound** to start or stop that ball's looping sound; changing ball type switches to its corresponding clip, and turning the sound off leaves the ball running. Disable Special FX to restore the classic lamp or Physics Simulation that was active before.
10. On a laptop or desktop, select a motion-wallpaper icon above the page to add an animated background. Select the house icon or the top-bar background color picker to stop it and restore the normal background.

Lamp moods and Plasma/Lightning moods are stored separately as JSON in this browser's `localStorage`; up to 3 lamp moods and up to 12 moods per FX type are kept locally. They are not uploaded or automatically shared with other browsers or devices. Fullscreen, local storage, and audio playback may depend on your browser and its permissions.

## 🎛️ Controls at a glance

| Control                          | What it changes                                                                                                                                               |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Small / Medium / Large**       | Classic lamp, Physics Simulation, or Plasma/Lightning Ball size                                                                                               |
| **Fullscreen button**            | Enter or leave fullscreen                                                                                                                                     |
| **Lamp play/pause**              | Pause or resume the lava lamp animation                                                                                                                       |
| **Ball base play/pause**         | Pause or resume the active Plasma/Lightning Ball animation                                                                                                    |
| **Dock graphics / Classic lamp** | Add selected artwork to the lamp or clear it and restore the Classic vessel                                                                                   |
| **Background color**             | Page background                                                                                                                                               |
| **Motion wallpaper**             | Four desktop-only animated backgrounds plus the house reset icon; color selection stops the animation                                                         |
| **Lamp Studio**                  | Vessel shape, wax and liquid colors, wax amount, blob scale, flow speed, ambient glow, and goo deformation strength                                           |
| **Mood presets / Generate**      | Apply a preset or create a randomized mood                                                                                                                    |
| **Custom lamp moods**            | Save up to three named lamp settings in this browser, apply them later, or remove them                                                                        |
| **Music player**                 | Load a local MP3, play or pause, seek, adjust volume, collapse or restore, and drag with bounded momentum                                                     |
| **Audio-player particle burst**  | Show a large orange burst on hover; the effect is the same in fullscreen and regular mode                                                                     |
| **Physics Simulation switch**    | Toggle between the Paper.js simulation and the classic lamp                                                                                                   |
| **Special FX Mode**              | Temporarily replace the current lamp with a pointer-reactive Plasma Ball or Lightning Ball, then restore the previous lamp mode                               |
| **Electricity sound**            | Toggle the selected ball's looping sound while Special FX is active; Plasma and Lightning use separate clips, and the ball visuals continue when sound is off |
| **Special FX settings / moods**  | Set the active ball's streamer color, ambient fill, light intensity, and streamer amount; save up to 12 separate moods for Plasma and Lightning               |
| **Refresh / Space**              | Refresh the page; use Space or the GSAP Developer scrubber to control the water-wave transition                                                               |

Physics Goo Strength changes the connections between wax blobs in Physics Simulation mode. In the classic lamp it controls the visual squash-and-stretch response when blobs overlap. These are artistic 2D effects, not a full fluid-dynamics simulation.

## 🧩 Project files

- `test.html` — the primary page used for current testing.
- `lavalamp.html`, `index.html`, and `custom-lavalamp.html` — sibling experiences with the same lamp, Physics Simulation, and Plasma/Lightning features.
- `css/` — page, wave-transition, and macOS-style dock styles.
- `scripts/` — lamp, wave-transition, and dock behavior.
- `scripts/dynamic-wallpaper.js` — desktop-only animated background icons and effects.
- `physics-simulation/` — isolated Paper.js simulation renderer, mode switch, and styles.
- `plasma-lightning-simulation/balls/` — dedicated Plasma Ball and Lightning Ball renderers, controls, and styles.
- `soundeffects/` — local audio effects, including the Plasma and Lightning ball sound clips.
- `images/` — the local browser icon and project screenshots.
- `backupHTMLFiles/` and `text/` — earlier versions and project notes.

## 🌐 External resources

The page uses externally hosted resources:

- [Google Fonts](https://fonts.google.com/) — interface typefaces
- [Font Awesome](https://fontawesome.com/) — interface icons
- [GSAP](https://gsap.com/) — animations, MorphSVG, and Developer Tools
- [Paper.js](https://paperjs.org/) — the optional Physics Simulation renderer, loaded from cdnjs
- CodePen-hosted PNG artwork — icons displayed in the macOS-style dock

An internet connection is needed to load these resources, including Paper.js when using Physics Simulation. The classic lamp is drawn locally in the browser with HTML canvas; the dock artwork and third-party libraries are loaded from their listed hosts.

## 🛠️ Current status

This is a work in progress, with ongoing visual and responsive refinements. The lava lamp is meant to be enjoyed; its details are still being tuned one small step at a time. 💜

💄 ## 🙏 Credits

🧬GOD, for creating the cosmic realm and for giving us life.
🤖Co-Pilot and 🤖**GPT-6 Lunafor the amazing programming**

💄🏮Lavalamp Inspiration: Techgrapple’s Custom Lava Lamp Online Simulator.

Special FX sound effects (Pixabay):

🎵 Audio: Amberdelic Space and Cosmic Space music:

- “virtual_vibes-electric-shock” by Dilip — Plasma Ball (`soundeffects/virtual_vibes-electric-shock.mp3`)
- “sparksfly6” by freesound_community — Lightning Ball (`soundeffects/sparksfly6.mp3`)

💚🦶🏽GSAP: For the wonderful Framework:
https://gsap.com/

🍎Mac Style OS:
2026 GSAP (https://codepen.io/GreenSock/pen/PwNeKZy)

➰ Carl's Creative Coding Club: Curve Wipe:
https://www.creativecodingclub.com/bundles/creative-coding-cl

🌀 Fluid Simulation:

- dat-gui JavaScript Controller Library
- http://code.google.com/p/dat-gui
-
- Copyright 2011 Data Arts Team, Google Creative Lab

🌊Waterwave: Paper JS:

Shalom 🕊✌ Aleichem
