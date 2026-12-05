# EARTH UNLOCKED: What Makes Our Planet Unique?

An interactive 3D planetary and tectonic visualizer built with **Three.js**, **HTML5 Canvas**, and **NASA/USGS datasets** for the **Earth and Space Science (ESS)** Performance Task (*"EARTH UNLOCKED: Exploring Our Planet Through an Interactive Website"*)[cite: 1, 2].

🌐 **Live Site:** [https://kufkamalra.github.io/earth-unlocked/](https://kufkamalra.github.io/earth-unlocked/)[cite: 1, 3]

---

## Overview & Website Sections

This educational web application explores how Earth's position in the solar system influences its internal structure, composition, and active geology across five core sections:

1. **01 — Earth's Place in the Solar System**
   - Examines Earth's position as the third planet from the Sun (~1 AU / 149.6 million km) inside the habitable zone and how solar radiation regulates surface temperatures to sustain liquid water[cite: 2].
2. **02 — What's Inside Earth?**
   - Breaks down Earth's four primary layers (**crust, mantle, outer core, and inner core**), major chemical elements (iron, oxygen, silicon, magnesium), physical states, and key functions such as magnetosphere generation[cite: 2].
3. **03 — Earth's Tectonic Processes**
   - Visualizes how internal heat drives mantle convection and lithospheric plate movement, covering earthquakes, volcanic eruptions, seafloor spreading, and mountain formation[cite: 2].
4. **04 — Earth vs. Other Planets**
   - Compares Earth with **Mercury, Venus, and Mars** across orbital distance, physical composition, active plate tectonics, and surface geology[cite: 1, 2].
5. **05 — What Makes Earth Different?**
   - Synthesizes the cause-and-effect relationship connecting Earth's orbital position, composition, internal structure, and tectonic activity, alongside scientific references[cite: 2].

---

## Tech Stack & Project Structure

Built with lightweight, zero-build frontend web technologies for fast loading on GitHub Pages[cite: 1]:

- **Languages:** HTML5 (`40.2%`), JavaScript (`34.9%`), CSS3 (`24.9%`)[cite: 1]
- **Graphics & Rendering:** Three.js (WebGL 3D planetary models) & HTML5 Canvas[cite: 1]

```text
earth-unlocked/
├── index.html             # Main application structure and 5-section content
├── css/                   # Layout, responsive styling, and visual themes
├── js/                    # Three.js 3D scenes, camera controls, and interactivity
├── earth.jpg              # Base Earth surface texture
├── earth-nasa.jpg         # High-resolution NASA Earth texture map
├── earth-clouds.jpg       # Atmospheric cloud layer texture
├── mercury.jpg            # Mercury planetary texture
├── venus.jpg              # Venus planetary texture
├── mars.jpg               # Mars planetary texture
├── moon.jpg               # Lunar surface texture
├── tectonic-map.png       # Labeled tectonic plate boundaries diagram
└── tectonics-video.mp4    # Animated tectonic process visual clip
```[cite: 1]

---

## Running Locally

Because this project uses vanilla HTML, CSS, and JavaScript without a bundler, you can run it locally using any static server (such as VS Code **Live Server** or Python):

```bash
git clone [https://github.com/Kufkamalra/earth-unlocked.git](https://github.com/Kufkamalra/earth-unlocked.git)
cd earth-unlocked
python -m http.server 8000
```[cite: 1]

Then open `http://localhost:8000` in your browser.

---

## Data & Scientific References

- **NASA** — Planetary Fact Sheets, Solar System Exploration, and Blue Marble Earth Imagery[cite: 1, 2]
- **USGS (United States Geological Survey)** — Plate Tectonics, Earthquakes, and Internal Earth Structure Datasets[cite: 1]
- **NOAA** — Ocean Floor Spreading and Geophysical Data
