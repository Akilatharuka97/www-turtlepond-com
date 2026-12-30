<?php
/**
 * Posts, pages, archives and the 404 screen.
 *
 * @package Turtle_Pond
 */

defined( 'ABSPATH' ) || exit;

get_header();
?>
<main class="inner-page">
<?php if ( have_posts() ) : ?>
	<?php while ( have_posts() ) : the_post(); ?>
		<article <?php post_class(); ?>>
			<?php if ( is_singular() ) : ?>
				<h1><?php the_title(); ?></h1>
				<?php the_content(); ?>
			<?php else : ?>
				<h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
				<?php the_excerpt(); ?>
			<?php endif; ?>
		</article>
	<?php endwhile; ?>
	<?php the_posts_pagination(); ?>
<?php else : ?>
	<h1><?php esc_html_e( 'Page not found', 'turtle-pond' ); ?></h1>
<?php endif; ?>
</main>
<?php
get_footer();
