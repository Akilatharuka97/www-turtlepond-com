<?php get_header(); ?>

<main>
    <?php
    $sections = array( 'banner', 'welcome', 'stay', 'location', 'dining', 'experiences', 'journal' );

    foreach ( $sections as $section ) :
        get_template_part( 'components/inc/home', $section );
    endforeach;
    ?>
</main>

<?php get_footer(); ?>
