<?php
/**
 * Server-side render for crixu-tiltwall/hero.
 *
 * @var array    $attributes Block attributes.
 * @var string   $content    Rendered inner blocks markup.
 * @var WP_Block $block      Block instance.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

( function ( $attributes, $content ) {
	$columns_count    = isset( $attributes['columns'] ) ? max( 3, min( 6, (int) $attributes['columns'] ) ) : 4;
	$tilt_style       = ! empty( $attributes['tiltStyle'] ) && in_array( $attributes['tiltStyle'], array( 'none', 'flat', '3d' ), true )
		? $attributes['tiltStyle']
		: '3d';
	$tilt_angle       = isset( $attributes['tiltAngle'] ) ? (float) $attributes['tiltAngle'] : 28;
	$tilt_angle       = 'flat' === $tilt_style ? max( -20, min( 20, $tilt_angle ) ) : max( -40, min( 40, $tilt_angle ) );
	$overlay_color    = ! empty( $attributes['overlayColor'] ) ? sanitize_hex_color( $attributes['overlayColor'] ) : null;
	$overlay_color    = $overlay_color ? $overlay_color : '#010210';
	$dim_ratio        = isset( $attributes['dimRatio'] ) ? max( 0, min( 100, (int) $attributes['dimRatio'] ) ) : 50;
	$min_height       = isset( $attributes['minHeight'] ) ? (int) $attributes['minHeight'] : 100;
	$min_height_unit  = ! empty( $attributes['minHeightUnit'] ) && in_array( $attributes['minHeightUnit'], array( 'vh', 'px', '%', 'vw', 'rem', 'em' ), true )
		? $attributes['minHeightUnit']
		: 'vh';
	$speed            = isset( $attributes['speed'] ) ? max( 5, (int) $attributes['speed'] ) : 30;
	$media_ids        = ! empty( $attributes['mediaIds'] ) && is_array( $attributes['mediaIds'] )
		? array_map( 'absint', $attributes['mediaIds'] )
		: array();

	$wrapper_classes = array( 'crixu-tiltwall' );
	if ( 'flat' === $tilt_style ) {
		$wrapper_classes[] = 'is-tilt-flat';
	} elseif ( '3d' === $tilt_style ) {
		$wrapper_classes[] = 'is-tilt-3d';
	}

	$wrapper_style = sprintf(
		'min-height:%d%s;--crixu-tiltwall-speed:%ds;--crixu-tiltwall-angle:%sdeg;',
		$min_height,
		esc_attr( $min_height_unit ),
		$speed,
		esc_attr( $tilt_angle )
	);

	$wrapper_attributes = get_block_wrapper_attributes(
		array(
			'class' => implode( ' ', $wrapper_classes ),
			'style' => $wrapper_style,
		)
	);

	$columns = crixu_tiltwall_distribute_images( $media_ids, $columns_count );
	?>
<div <?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<?php if ( ! empty( $media_ids ) ) : ?>
	<div class="crixu-tiltwall__background" aria-hidden="true">
		<?php foreach ( $columns as $column_index => $column_ids ) : ?>
			<div class="crixu-tiltwall__column crixu-tiltwall__column--<?php echo ( 0 === $column_index % 2 ) ? 'up' : 'down'; ?>">
				<div class="crixu-tiltwall__track">
					<?php for ( $dup = 0; $dup < 2; $dup++ ) : ?>
						<div class="crixu-tiltwall__list">
							<?php foreach ( $column_ids as $attachment_id ) : ?>
								<div class="crixu-tiltwall__item">
									<?php
									echo wp_get_attachment_image(
										$attachment_id,
										'large',
										false,
										array(
											'loading' => 'lazy',
											'class'   => 'crixu-tiltwall__image',
											'sizes'   => '300px',
										)
									);
									?>
								</div>
							<?php endforeach; ?>
						</div>
					<?php endfor; ?>
				</div>
			</div>
		<?php endforeach; ?>
	</div>
	<?php endif; ?>

	<div class="crixu-tiltwall__overlay" style="background-color:<?php echo esc_attr( $overlay_color ); ?>;opacity:<?php echo esc_attr( $dim_ratio / 100 ); ?>;"></div>

	<div class="crixu-tiltwall__content">
		<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
	</div>
</div>
<?php
} )( $attributes, $content );
