# Earth Unlocked - ESS Performance Task

This is my interactive website for my Grade 11 Earth and Space Science (ESS) performance task. The goal of the project is to explain what makes Earth unique compared to other planets in the solar system using 3D visuals and animations instead of just a normal presentation.

Live site link: https://kufkamalra.github.io/earth-unlocked/

## What's Inside the Website

The site is divided into 5 main parts based on my class lesson and rubric:

1. **Earth's Place in the Solar System** - Talks about Earth being the 3rd planet from the sun (around 1 AU / 149.6 million km) and how that distance keeps temperatures right for liquid water to exist.
2. **What's Inside Earth?** - Shows the 4 layers of the Earth (crust, mantle, outer core, inner core), what elements they are mostly made of like iron and silicon, and how the outer core creates Earth's magnetic field.
3. **Earth's Tectonic Processes** - Explains plate tectonics and how heat inside the mantle causes convection currents that move the plates around, causing earthquakes, volcanoes, seafloor spreading, and mountains.
4. **Earth vs. Other Planets** - A comparison table comparing Earth to Mercury, Venus, and Mars in terms of distance, composition, plate tectonics, and surface features.
5. **What Makes Earth Different?** - Summary of how Earth's position, internal layers, and tectonic activity all connect together to support life, plus my own conclusion.

## Files in this Repo

I made this using basic HTML, CSS, and JavaScript (plus Three.js for the 3D globe models) so it loads fast on GitHub Pages without needing any heavy setup.

```text
earth-unlocked/
├── index.html            # main page with all 5 sections and comparison table
├── css/                  # styling and layout files
├── js/                   # scripts for the 3d planets and interactive buttons
├── earth.jpg             # earth texture
├── earth-nasa.jpg        # higher quality nasa earth map
├── earth-clouds.jpg      # cloud layer for the 3d globe
├── mercury.jpg           # mercury texture
├── venus.jpg             # venus texture
├── mars.jpg              # mars texture
├── moon.jpg              # moon texture
├── tectonic-map.png      # diagram of tectonic plate boundaries
└── tectonics-video.mp4   # short clip showing plate movement
```

## How to Run it Locally

If you want to test it on your own laptop without opening the live link, just download the repo or clone it and open `index.html` using VS Code Live Server (opening the file directly might block some 3D textures from loading because of browser CORS rules).

```bash
git clone [https://github.com/Kufkamalra/earth-unlocked.git](https://github.com/Kufkamalra/earth-unlocked.git)
```

## References / Sources Used

- NASA Solar System Exploration & Planetary Fact Sheets (used for planet distances, sizes, and Earth textures)
- USGS (United States Geological Survey) - Plate Tectonics & Inside the Earth
- NOAA - Seafloor Spreading & Ocean Floor data
- Grade 11 Earth and Space Science class notes / module

