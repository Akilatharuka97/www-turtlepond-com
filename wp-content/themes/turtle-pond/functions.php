<?php
/**
 * Turtle Pond theme setup.
 *
 * @package Turtle_Pond
 */

defined( 'ABSPATH' ) || exit;

/** Escaped URL of a file in the theme's images folder. */
function turtle_pond_image( $file ) {
	return esc_url( get_theme_file_uri( 'images/' . $file ) );
}

/** Escaped URL of a file in the theme's videos folder. */
function turtle_pond_video( $file ) {
	return esc_url( get_theme_file_uri( 'videos/' . $file ) );
}

/** Link to a home page section, from the home page or from any other page. */
function turtle_pond_anchor( $section ) {
	return esc_url( ( is_front_page() ? '' : home_url( '/' ) ) . '#' . $section );
}

/** Version a theme file by its modification time, so browsers pick up changes. */
function turtle_pond_version( $file ) {
	return (string) filemtime( get_theme_file_path( $file ) );
}

add_action(
	'after_setup_theme',
	function () {
		add_theme_support( 'title-tag' );
		add_theme_support( 'post-thumbnails' );
		add_theme_support( 'html5', array( 'style', 'script', 'gallery', 'caption' ) );
	}
);

add_action(
	'wp_enqueue_scripts',
	function () {
		wp_enqueue_style( 'turtle-pond-fonts', 'https://fonts.googleapis.com/css2?family=Dorsa&family=Inter:wght@200;400;500;600;700;800&family=Playfair+Display:wght@400&family=Vidaloka&display=swap', array(), null );

		wp_enqueue_style( 'turtle-pond-style', get_theme_file_uri( 'sass/style.min.css' ), array(), turtle_pond_version( 'sass/style.min.css' ) );
		if ( is_front_page() ) {
			wp_enqueue_style( 'turtle-pond-home', get_theme_file_uri( 'sass/home.min.css' ), array( 'turtle-pond-style' ), turtle_pond_version( 'sass/home.min.css' ) );
		}

		// Owl Carousel lives in libraries.js; the page scripts are in scripts.js.
		$scripts = is_front_page() ? array( 'libraries', 'loader', 'sound', 'ripple', 'scripts' ) : array( 'libraries', 'ripple', 'scripts' );
		foreach ( $scripts as $name ) {
			$deps = in_array( $name, array( 'libraries', 'scripts' ), true ) ? array( 'jquery' ) : array();
			wp_enqueue_script( "turtle-pond-$name", get_theme_file_uri( "js/$name.js" ), $deps, turtle_pond_version( "js/$name.js" ), true );
		}
	}
);

/* The home page has no blocks: keep WordPress's block styles away from the design. */
add_action(
	'wp_enqueue_scripts',
	function () {
		if ( is_front_page() ) {
			foreach ( array( 'wp-block-library', 'wp-block-library-theme', 'global-styles', 'classic-theme-styles' ) as $handle ) {
				wp_dequeue_style( $handle );
			}
		}
	},
	100
);

/* The admin bar would cover the fixed header of the home page. */
add_filter(
	'show_admin_bar',
	function ( $show ) {
		return is_front_page() ? false : $show;
	}
);

add_filter(
	'pre_get_document_title',
	function ( $title ) {
		return is_front_page() ? 'Turtle Pond · Wilpattu' : $title;
	}
);

add_action(
	'wp_head',
	function () {
		if ( ! is_front_page() ) {
			return;
		}
		echo '<meta name="description" content="' . esc_attr( "Turtle Pond, Wilpattu: handcrafted villas on the edge of Sri Lanka's largest national park." ) . '">' . "\n";
		echo '<link rel="preload" as="image" href="' . turtle_pond_image( 'hero.webp' ) . '">' . "\n";
	},
	1
);

add_filter(
	'wp_resource_hints',
	function ( $urls, $type ) {
		if ( 'preconnect' === $type ) {
			$urls[] = array( 'href' => 'https://fonts.gstatic.com', 'crossorigin' => 'anonymous' );
		}
		return $urls;
	},
	10,
	2
);

/**
 * Favicon. Used until a Site Icon is chosen in Settings > General.
 */
function turtle_pond_site_icon( $url, $size ) {
	if ( $url ) {
		return $url;
	}
	foreach ( array( 32, 180, 192, 270 ) as $file_size ) {
		if ( $size <= $file_size ) {
			return get_theme_file_uri( "images/favicon/favicon-$file_size.png" );
		}
	}
	return get_theme_file_uri( 'images/favicon/favicon-512.png' );
}
add_filter( 'get_site_icon_url', 'turtle_pond_site_icon', 10, 2 );
