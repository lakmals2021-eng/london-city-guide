# London City Guide

A responsive City Guide website for London. Built with HTML, CSS and JavaScript only (no frameworks, no libraries, no backend).

## Pages
- Home
- Attractions (6 places with pictures, filter buttons and search)
- Favourites (places you saved)
- About
- Contact (form with checks)

## Features
- Responsive design: one column on phones, two columns on bigger screens (CSS media query)
- Filter attractions by Landmarks, Museums or Parks
- Search attractions by name
- Add and remove favourites (saved in the browser with localStorage) with a live count in the menu
- Contact form checks with error and success messages (JavaScript DOM)
- Burger menu on phones (opens and closes with JavaScript)
- Colourful Home page with a picture banner, topic boxes, fun facts and a big picture section

## How to run
Open the folder in VS Code and use Live Server on `pages/index.html`.

## Folders
- `css/` style.css
- `js/` script.js
- `pages/` the HTML pages
- `media/` the pictures
- `evidence/` Lighthouse pictures (Problem1.png before, Fix1.png after)

## Lighthouse (Performance)
- Problem: Performance score was 65 because the pictures were too big.
- Fix: I made the pictures smaller. Performance score became 82.

## Pictures
Some pictures are AI-generated and some were downloaded from free image sites such as Pexels.

## AI help
I used Claude (an AI helper) for guidance and code examples. I tested the website and learned how the code works.
