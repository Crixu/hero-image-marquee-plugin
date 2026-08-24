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
	 * Mirrors crixu_tiltwall_distribute_images() in the PHP renderer so the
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

	registerBlockType( 'crixu/tiltwall', {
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
				className: 'crixu-tiltwall' + tiltClass,
				style: {
					minHeight: minHeight + minHeightUnit,
					'--crixu-tiltwall-angle': tiltAngle + 'deg',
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
								? __( 'Edit Images', 'crixu-tiltwall' )
								: __( 'Select Images', 'crixu-tiltwall' )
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
						{ title: __( 'Images', 'crixu-tiltwall' ) },
						mediaUploadButton,
						mediaIds.length
							? el(
									'p',
									{ className: 'description' },
									mediaIds.length +
										' ' +
										__( 'images selected', 'crixu-tiltwall' )
							  )
							: null
					),
					el(
						PanelBody,
						{ title: __( 'Layout', 'crixu-tiltwall' ) },
						el( RangeControl, {
							label: __( 'Columns', 'crixu-tiltwall' ),
							value: columns,
							min: 3,
							max: 6,
							onChange: function ( value ) {
								setAttributes( { columns: value } );
							},
						} ),
						el( SelectControl, {
							label: __( 'Tilt style', 'crixu-tiltwall' ),
							value: tiltStyle,
							options: [
								{ label: __( 'None', 'crixu-tiltwall' ), value: 'none' },
								{ label: __( 'Flat (2D)', 'crixu-tiltwall' ), value: 'flat' },
								{ label: __( '3D', 'crixu-tiltwall' ), value: '3d' },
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
									label: __( 'Tilt angle', 'crixu-tiltwall' ),
									value: tiltAngle,
									min: angleRange.min,
									max: angleRange.max,
									onChange: function ( value ) {
										setAttributes( { tiltAngle: value } );
									},
							  } )
							: null,
						el( RangeControl, {
							label: __( 'Scroll speed (seconds per loop)', 'crixu-tiltwall' ),
							value: speed,
							min: 10,
							max: 60,
							onChange: function ( value ) {
								setAttributes( { speed: value } );
							},
						} ),
						el( RangeControl, {
							label: __( 'Minimum height (vh)', 'crixu-tiltwall' ),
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
							title: __( 'Overlay', 'crixu-tiltwall' ),
							colorSettings: [
								{
									value: overlayColor,
									onChange: function ( value ) {
										setAttributes( { overlayColor: value || '#010210' } );
									},
									label: __( 'Overlay Color', 'crixu-tiltwall' ),
								},
							],
						},
						el( RangeControl, {
							label: __( 'Overlay Opacity', 'crixu-tiltwall' ),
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
							className: 'crixu-tiltwall__background',
							style: { '--crixu-tiltwall-speed': speed + 's' },
						},
						mediaIds.length
							? buckets.map( function ( bucket, columnIndex ) {
									return el(
										'div',
										{
											className:
												'crixu-tiltwall__column crixu-tiltwall__column--' +
												( columnIndex % 2 === 0 ? 'up' : 'down' ),
											key: columnIndex,
										},
										el(
											'div',
											{ className: 'crixu-tiltwall__track' },
											[ 0, 1 ].map( function ( dup ) {
												return el(
													'div',
													{ className: 'crixu-tiltwall__list', key: dup },
													bucket.map( function ( image, itemIndex ) {
														return image && image.source_url
															? el(
																	'div',
																	{
																		className: 'crixu-tiltwall__item',
																		key: itemIndex,
																	},
																	el( 'img', {
																		className: 'crixu-tiltwall__image',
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
										label: __( 'Tiltwall', 'crixu-tiltwall' ),
										instructions: __(
											'Select images in the sidebar to enable the auto-scrolling background.',
											'crixu-tiltwall'
										),
									},
									mediaUploadButton
							  )
					),
					el( 'div', {
						className: 'crixu-tiltwall__overlay',
						style: { backgroundColor: overlayColor, opacity: dimRatio / 100 },
					} ),
					el(
						'div',
						{ className: 'crixu-tiltwall__content' },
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
