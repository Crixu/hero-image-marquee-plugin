=== Hero Image Marquee ===
Contributors: crixu
Plugin URI: https://crixu.blog/plugins/
Tags: block, gutenberg, hero, gallery, marquee
Requires at least: 6.3
Tested up to: 6.7
Requires PHP: 7.4
Stable tag: 1.0.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

A Gutenberg hero block with a tilted, endlessly auto-scrolling image mosaic background and a Cover-block-style overlay.

== Description ==

Hero Image Marquee adds a full-bleed hero block whose background is built from images you select — arranged into columns that scroll endlessly, alternating direction, with an optional flat or 3D tilt. A Cover-block-style color overlay sits on top, and any inner blocks (headings, buttons, etc.) render above that.

* Full-bleed hero background built from images you select in the block editor
* Endless vertical auto-scroll, alternating direction per column
* Adjustable tilt: none, flat (2D), or 3D perspective
* Configurable columns (3–6), scroll speed, and minimum height
* Cover-block style overlay color and opacity
* Respects `prefers-reduced-motion`

== Installation ==

1. Upload the plugin files to `wp-content/plugins/hero-image-marquee`, or install directly through the WordPress plugins screen.
2. Activate the plugin through the 'Plugins' screen in WordPress.
3. Add the "Hero Image Marquee" block from the block inserter (category: Design).

== Frequently Asked Questions ==

= Do I need a build step to use or modify this plugin? =

No. The editor script is plain JavaScript using WordPress's registered globals (`wp.blocks`, `wp.element`, etc.), so no bundler is required.

= How many images do I need? =

The block works with any number of images; fewer than the columns × 6 minimum are cycled to fill every column.

== Screenshots ==

1. 3D tilt — the default perspective-tilted, auto-scrolling image mosaic with overlay.
2. Flat 2D tilt — the same block with a flat rotation instead of a 3D perspective.
3. No tilt — images scroll straight up/down with no rotation.

== Changelog ==

= 1.0.0 =
* Initial release.
