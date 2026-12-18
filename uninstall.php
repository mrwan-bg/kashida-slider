<?php
/**
 * Removes plugin options. Saved sliders are kept unless KASHSL_REMOVE_DATA is defined as true.
 *
 * @package KashidaSlider
 */

defined( 'WP_UNINSTALL_PLUGIN' ) || exit;

delete_option( 'kashsl_schema_version' );
delete_option( 'kashsl_content_ver' );

if ( defined( 'KASHSL_REMOVE_DATA' ) && KASHSL_REMOVE_DATA ) {
	$kashsl_ids = get_posts( array( 'post_type' => 'kashsl_slider', 'post_status' => 'any', 'numberposts' => -1, 'fields' => 'ids' ) );
	foreach ( $kashsl_ids as $kashsl_id ) {
		wp_delete_post( $kashsl_id, true );
	}
}
