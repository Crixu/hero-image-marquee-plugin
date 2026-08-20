# Hero Image Marquee

A Gutenberg block for WordPress that renders a full-bleed hero background of tilted, endlessly auto-scrolling image gallery columns (a parallax-style background slider) with an adjustable, Cover-block-style overlay. Place any blocks on top of it.

More plugins: [crixu.blog/plugins](https://crixu.blog/plugins/)

## Screenshots

| 3D tilt | Flat 2D tilt | No tilt |
| --- | --- | --- |
| ![3D tilt](assets/screenshot-1.png) | ![Flat 2D tilt](assets/screenshot-2.png) | ![No tilt](assets/screenshot-3.png) |

Auto-scroll in motion: [assets/hero-marquee.gif](assets/hero-marquee.gif)

![Hero Image Marquee auto-scrolling](assets/hero-marquee.gif)

## Features

- Full-bleed hero background built from images you select in the block editor
- Endless vertical auto-scroll, alternating direction per column
- Adjustable tilt: none, flat (2D), or 3D perspective
- Configurable columns (3–6), scroll speed, and minimum height
- Cover-block style overlay color and opacity
- Respects `prefers-reduced-motion`
- No build step — plain JS using WordPress editor globals

## Installation

1. Download or clone this repository into `wp-content/plugins/hero-image-marquee`.
2. Activate **Hero Image Marquee** from the Plugins screen in wp-admin.
3. Add the **Hero Image Marquee** block from the block inserter (category: Design).

## Usage

1. Insert the block and select images in the sidebar's **Images** panel.
2. Adjust columns, tilt style/angle, scroll speed, minimum height, and overlay color/opacity in the **Layout** and **Overlay** panels.
3. Add any inner blocks (headings, buttons, etc.) inside the hero — they render above the overlay.

## Requirements

- WordPress 6.3+
- PHP 7.4+

## Development

This plugin ships plain JavaScript and CSS with no build tooling required. Block metadata lives in [`block.json`](block.json), the editor UI in [`index.js`](index.js), and the front-end markup in [`render.php`](render.php).

## License

GPL-2.0-or-later. See [LICENSE](LICENSE).
