# VELORA One Pro — Night Studio

A responsive flagship smartphone launch website built with HTML, CSS and vanilla JavaScript. The experience includes an interactive CSS 3D phone, a dark studio interface and an animated VELORA logo intro.

## Getting started

1. Extract `VELORA-Logo-3D-Loader.zip`.
2. Open the `VELORA-Loader` folder.
3. Open `index.html` in a modern browser.

No installation, build step, API key or external assets are required.

For local development, you can also open a terminal in the project folder and run:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000. On Windows, use `py -m http.server 8000` if Python is installed.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure, navigation, 3D model markup, loader and reservation dialog |
| `style.css` | Themes, responsive layouts, 3D transforms, lighting and animations |
| `script.js` | Theme switching, phone rotation, finish selection, camera controls and loader timing |

## Features

- Dark and light themes with saved preferences
- Interactive CSS 3D phone with drag and keyboard rotation
- Front and back view toggle
- Graphite Titanium, Ion Silver and Ember Titanium finishes
- Acid, Ice and Amber studio lighting
- Camera mode selector and expandable specifications
- Responsive navigation and a concept reservation form
- Animated VELORA emblem, rotating 3D phone and loading bar
- Replay Intro button in the footer
- Reduced-motion support

## Using the studio

Drag the phone horizontally to rotate it. Focus the phone area and use the arrow keys for keyboard control. Use the view button to switch between the front and back. Select a finish in the design section and use the Light rig button to cycle studio lighting.

The theme button switches between dark and light modes. The footer's Replay Intro button plays the loader again. Press Escape to dismiss the intro.

## Customization

Edit the product copy and sections in `index.html`. Theme colors, model materials and animation keyframes are in `style.css`. The `finishes`, `modes` and `rigs` objects in `script.js` control the selectable options.

## Storage and hosting

This is a frontend concept. Theme preferences and the most recent reservation are stored in the browser's local storage. Reservations are not sent to a server and do not place real orders. Browser storage may be unavailable in some private or restricted environments.

The project can be hosted on a static web host by uploading the three project files together. A real booking service would require a backend and appropriate handling of customer data.
