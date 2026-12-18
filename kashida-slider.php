<?php
/**
 * Plugin Name:       Kashida Slider
 * Description:       A lightweight visual slider and carousel builder by Kashida Media Services. Create custom slides or responsive carousels from Posts, WooCommerce Products and Portfolio projects, and show client or partner logos.
 * Version: 1.5.0
 * Requires at least: 6.0
 * Requires PHP:      7.4
 * Author:            Mrwan elGobee
 * Author URI:        https://kashida.ly/
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       kashida-slider
 * Domain Path:       /languages
 *
 * @package KashidaSlider
 */

defined( 'ABSPATH' ) || exit;

define( 'KASHSL_VERSION', '1.5.0' );
define( 'KASHSL_FILE', __FILE__ );
define( 'KASHSL_DIR', plugin_dir_path( __FILE__ ) );
define( 'KASHSL_URL', plugin_dir_url( __FILE__ ) );
define( 'KASHSL_SCHEMA_VERSION', 1 );

require_once KASHSL_DIR . 'includes/class-kashsl-schema.php';
require_once KASHSL_DIR . 'includes/class-kashsl-storage.php';
require_once KASHSL_DIR . 'includes/class-kashsl-source.php';
require_once KASHSL_DIR . 'includes/class-kashsl-renderer.php';
if ( is_admin() ) {
	require_once KASHSL_DIR . 'includes/class-kashsl-help.php';
	require_once KASHSL_DIR . 'includes/class-kashsl-admin.php';
}

/**
 * Required capability for managing sliders.
 *
 * @return string
 */
function kashsl_capability() {
	return apply_filters( 'kashsl_capability', 'manage_options' );
}

/**
 * Asset version: plugin version plus the file's modification time, so edited files are never served from a stale browser cache.
 *
 * @param string $file Path relative to the plugin folder.
 * @return string
 */
function kashsl_asset_version( $file ) {
	$path = KASHSL_DIR . $file;
	return file_exists( $path ) ? KASHSL_VERSION . '.' . filemtime( $path ) : KASHSL_VERSION;
}

add_action( 'init', array( 'KASHSL_Storage', 'register' ) );
add_action( 'init', array( 'KASHSL_Storage', 'migrate' ), 11 );
add_action( 'init', array( 'KASHSL_Source', 'hooks' ) );
add_action( 'init', array( 'KASHSL_Renderer', 'hooks' ) );
if ( is_admin() ) {
	add_action( 'init', array( 'KASHSL_Admin', 'hooks' ) );
}

register_activation_hook( __FILE__, 'kashsl_activate' );
function kashsl_activate() {
	if ( version_compare( PHP_VERSION, '7.4', '<' ) || version_compare( get_bloginfo( 'version' ), '6.0', '<' ) ) {
		deactivate_plugins( plugin_basename( __FILE__ ) );
		wp_die( esc_html__( 'Kashida Slider requires PHP 7.4+ and WordPress 6.0+.', 'kashida-slider' ) );
	}
	KASHSL_Storage::register();
	KASHSL_Storage::migrate();
}
