<?php
/**
 * Home page. Each section lives in template-parts/home.
 *
 * @package Turtle_Pond
 */

defined( 'ABSPATH' ) || exit;

get_header();
get_template_part( 'template-parts/home/loader' );
get_template_part( 'template-parts/home/header' );
?>
<main class="page" id="page">
<?php
foreach ( array( 'hero', 'welcome', 'stay', 'location', 'dining', 'experiences', 'journal', 'footer' ) as $section ) {
	get_template_part( 'template-parts/home/' . $section );
}
?>
</main>
<?php
get_footer();
