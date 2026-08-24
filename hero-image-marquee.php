<?php
/**
 * Plugin Name: Hero Image Marquee
 * Plugin URI: https://github.com/crixu/hero-image-marquee-plugin
 * Description: Full-bleed hero sections with a parallax-style tilted, auto-scrolling image gallery background and a Cover-block-style overlay. Place any blocks on top.
 * Version: 1.0.0
 * Requires at least: 6.3
 * Requires PHP: 7.4
 * Author: Lucas Radke
 * Author URI: https://crixu.blog/plugins/
 * License: GPL-2.0-or-later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: hero-image-marquee
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'HERO_IMAGE_MARQUEE_VERSION', '1.0.0' );
define( 'HERO_IMAGE_MARQUEE_DIR', __DIR__ );

add_action( 'init', 'hero_image_marquee_register_block' );

function hero_image_marquee_register_block() {
	register_block_type( HERO_IMAGE_MARQUEE_DIR );
}

/**
 * Distributes attachment IDs round-robin into columns, cycling the
 * list so every column has at least $per_column_min images even if
 * the user selected fewer images than columns * $per_column_min.
 *
 * @param int[] $media_ids      Attachment IDs.
 * @param int   $columns_count  Number of columns.
 * @param int   $per_column_min Minimum images per column.
 * @return array<int, int[]> One array of attachment IDs per column.
 */
function hero_image_marquee_distribute_images( $media_ids, $columns_count, $per_column_min = 6 ) {
	$columns = array_fill( 0, $columns_count, array() );

	if ( empty( $media_ids ) ) {
		return $columns;
	}

	$media_ids    = array_values( $media_ids );
	$total_needed = $columns_count * $per_column_min;
	$cursor       = 0;

	for ( $i = 0; $i < $total_needed; $i++ ) {
		$column_index                = (int) floor( $i / $per_column_min );
		$columns[ $column_index ][]  = $media_ids[ $cursor % count( $media_ids ) ];
		$cursor++;
	}

	return $columns;
}
