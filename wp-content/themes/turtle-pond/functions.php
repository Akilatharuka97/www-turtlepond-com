<?php
/**
 * Turtle Pond theme setup.
 *
 * @package Turtle_Pond
 */

defined( 'ABSPATH' ) || exit;

/** Escaped URL of a file in the theme's assets folder. */
function turtle_pond_asset( $file ) {
	return esc_url( get_theme_file_uri( 'assets/' . $file ) );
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

		if ( ! is_front_page() ) {
			wp_enqueue_style( 'turtle-pond', get_stylesheet_uri(), array(), turtle_pond_version( 'style.css' ) );
			return;
		}

		wp_enqueue_style( 'turtle-pond-home', get_theme_file_uri( 'css/style.css' ), array(), turtle_pond_version( 'css/style.css' ) );
		foreach ( array( 'loader', 'sound', 'ripple', 'main' ) as $name ) {
			wp_enqueue_script( "turtle-pond-$name", get_theme_file_uri( "js/$name.js" ), array(), turtle_pond_version( "js/$name.js" ), true );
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

/* The design uses .page for its scaled stage, so <body> must not carry that class. */
add_filter(
	'body_class',
	function ( $classes ) {
		return is_front_page() ? array_diff( $classes, array( 'page' ) ) : $classes;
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
		echo '<link rel="preload" as="image" href="' . turtle_pond_asset( 'hero.webp' ) . '">' . "\n";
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
