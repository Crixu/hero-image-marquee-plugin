( function ( blocks, element, blockEditor, components, data, i18n ) {
	var registerBlockType = blocks.registerBlockType;
	var el = element.createElement;
	var Fragment = element.Fragment;
	var useBlockProps = blockEditor.useBlockProps;
	var InnerBlocks = blockEditor.InnerBlocks;
	var InspectorControls = blockEditor.InspectorControls;
	var MediaUpload = blockEditor.MediaUpload;
	var MediaUploadCheck = blockEditor.MediaUploadCheck;
	var PanelColorSettings = blockEditor.PanelColorSettings;
	var PanelBody = components.PanelBody;
	var RangeControl = components.RangeControl;
	var SelectControl = components.SelectControl;
	var Button = components.Button;
	var Placeholder = components.Placeholder;
	var useSelect = data.useSelect;
	var __ = i18n.__;

	/**
	 * Mirrors hero_image_marquee_distribute_images() in the PHP renderer so the
	 * editor preview matches the front end. Cycles images so every column has
	 * at least PER_COLUMN_MIN items even if fewer images were selected.
	 */
	var PER_COLUMN_MIN = 6;
	function distributeImages( images, columnsCount ) {
		var valid = ( images || [] ).filter( Boolean );
		var buckets = [];
		var c;

		for ( c = 0; c < columnsCount; c++ ) {
			buckets.push( [] );
		}

		if ( ! valid.length ) {
			return buckets;
		}

		var totalNeeded = columnsCount * PER_COLUMN_MIN;
		var cursor = 0;
		var i;

		for ( i = 0; i < totalNeeded; i++ ) {
			var columnIndex = Math.floor( i / PER_COLUMN_MIN );
			buckets[ columnIndex ].push( valid[ cursor % valid.length ] );
			cursor++;
		}

		return buckets;
	}

	registerBlockType( 'hero-image-marquee/hero', {
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var mediaIds = attributes.mediaIds;
			var columns = attributes.columns;
			var tiltStyle = attributes.tiltStyle;
			var tiltAngle = attributes.tiltAngle;
			var overlayColor = attributes.overlayColor;
			var dimRatio = attributes.dimRatio;
			var minHeight = attributes.minHeight;
			var minHeightUnit = attributes.minHeightUnit;
			var speed = attributes.speed;

			var images = useSelect(
				function ( select ) {
					if ( ! mediaIds || ! mediaIds.length ) {
						return [];
					}
					return mediaIds.map( function ( id ) {
						return select( 'core' ).getMedia( id );
					} );
				},
				[ mediaIds ]
			);

			var tiltClass =
				tiltStyle === 'flat' ? ' is-tilt-flat' : tiltStyle === '3d' ? ' is-tilt-3d' : '';

			var blockProps = useBlockProps( {
				className: 'hero-image-marquee' + tiltClass,
				style: {
					minHeight: minHeight + minHeightUnit,
					'--hero-image-marquee-angle': tiltAngle + 'deg',
				},
			} );

			var angleRange = tiltStyle === 'flat' ? { min: -20, max: 20 } : { min: -40, max: 40 };

			function onSelectImages( media ) {
				setAttributes( {
					mediaIds: media.map( function ( item ) {
						return item.id;
					} ),
				} );
			}

			var buckets = distributeImages( images, columns );

			var mediaUploadButton = el(
				MediaUploadCheck,
				{},
				el( MediaUpload, {
					onSelect: onSelectImages,
					allowedTypes: [ 'image' ],
					multiple: true,
					gallery: true,
					value: mediaIds,
					render: function ( obj ) {
						return el(
							Button,
							{ variant: 'primary', onClick: obj.open },
							mediaIds.length
								? __( 'Edit Images', 'hero-image-marquee' )
								: __( 'Select Images', 'hero-image-marquee' )
						);
					},
				} )
			);

			return el(
				Fragment,
				{},
				el(
					InspectorControls,
					{},
					el(
						PanelBody,
						{ title: __( 'Images', 'hero-image-marquee' ) },
						mediaUploadButton,
						mediaIds.length
							? el(
									'p',
									{ className: 'description' },
									mediaIds.length +
										' ' +
										__( 'images selected', 'hero-image-marquee' )
							  )
							: null
					),
					el(
						PanelBody,
						{ title: __( 'Layout', 'hero-image-marquee' ) },
						el( RangeControl, {
							label: __( 'Columns', 'hero-image-marquee' ),
							value: columns,
							min: 3,
							max: 6,
							onChange: function ( value ) {
								setAttributes( { columns: value } );
							},
						} ),
						el( SelectControl, {
							label: __( 'Tilt style', 'hero-image-marquee' ),
							value: tiltStyle,
							options: [
								{ label: __( 'None', 'hero-image-marquee' ), value: 'none' },
								{ label: __( 'Flat (2D)', 'hero-image-marquee' ), value: 'flat' },
								{ label: __( '3D', 'hero-image-marquee' ), value: '3d' },
							],
							onChange: function ( value ) {
								var nextAngle = tiltAngle;
								if ( 'flat' === value ) {
									nextAngle = Math.max( -20, Math.min( 20, tiltAngle ) );
								}
								setAttributes( { tiltStyle: value, tiltAngle: nextAngle } );
							},
						} ),
						tiltStyle !== 'none'
							? el( RangeControl, {
									label: __( 'Tilt angle', 'hero-image-marquee' ),
									value: tiltAngle,
									min: angleRange.min,
									max: angleRange.max,
									onChange: function ( value ) {
										setAttributes( { tiltAngle: value } );
									},
							  } )
							: null,
						el( RangeControl, {
							label: __( 'Scroll speed (seconds per loop)', 'hero-image-marquee' ),
							value: speed,
							min: 10,
							max: 60,
							onChange: function ( value ) {
								setAttributes( { speed: value } );
							},
						} ),
						el( RangeControl, {
							label: __( 'Minimum height (vh)', 'hero-image-marquee' ),
							value: minHeight,
							min: 40,
							max: 100,
							onChange: function ( value ) {
								setAttributes( { minHeight: value } );
							},
						} )
					),
					el(
						PanelColorSettings,
						{
							title: __( 'Overlay', 'hero-image-marquee' ),
							colorSettings: [
								{
									value: overlayColor,
									onChange: function ( value ) {
										setAttributes( { overlayColor: value || '#010210' } );
									},
									label: __( 'Overlay Color', 'hero-image-marquee' ),
								},
							],
						},
						el( RangeControl, {
							label: __( 'Overlay Opacity', 'hero-image-marquee' ),
							value: dimRatio,
							min: 0,
							max: 100,
							step: 10,
							onChange: function ( value ) {
								setAttributes( { dimRatio: value } );
							},
						} )
					)
				),
				el(
					'div',
					blockProps,
					el(
						'div',
						{
							className: 'hero-image-marquee__background',
							style: { '--hero-image-marquee-speed': speed + 's' },
						},
						mediaIds.length
							? buckets.map( function ( bucket, columnIndex ) {
									return el(
										'div',
										{
											className:
												'hero-image-marquee__column hero-image-marquee__column--' +
												( columnIndex % 2 === 0 ? 'up' : 'down' ),
											key: columnIndex,
										},
										el(
											'div',
											{ className: 'hero-image-marquee__track' },
											[ 0, 1 ].map( function ( dup ) {
												return el(
													'div',
													{ className: 'hero-image-marquee__list', key: dup },
													bucket.map( function ( image, itemIndex ) {
														return image && image.source_url
															? el(
																	'div',
																	{
																		className: 'hero-image-marquee__item',
																		key: itemIndex,
																	},
																	el( 'img', {
																		className: 'hero-image-marquee__image',
																		src: image.source_url,
																		alt: image.alt_text || '',
																	} )
															  )
															: null;
													} )
												);
											} )
										)
									);
							  } )
							: el(
									Placeholder,
									{
										icon: 'images-alt2',
										label: __( 'Hero Image Marquee', 'hero-image-marquee' ),
										instructions: __(
											'Select images in the sidebar to enable the auto-scrolling background.',
											'hero-image-marquee'
										),
									},
									mediaUploadButton
							  )
					),
					el( 'div', {
						className: 'hero-image-marquee__overlay',
						style: { backgroundColor: overlayColor, opacity: dimRatio / 100 },
					} ),
					el(
						'div',
						{ className: 'hero-image-marquee__content' },
						el( InnerBlocks, { templateLock: false } )
					)
				)
			);
		},
		save: function () {
			return el( InnerBlocks.Content );
		},
	} );
} )( window.wp.blocks, window.wp.element, window.wp.blockEditor, window.wp.components, window.wp.data, window.wp.i18n );
