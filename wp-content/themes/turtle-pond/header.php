<?php defined( 'ABSPATH' ) || exit; ?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo( 'charset' ); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<?php
if ( is_front_page() ) :
    get_template_part( 'components/inc/home', 'loader' );
endif;
?>

<!-- Custom cursor (desktop only) -->
<div class="cursor" aria-hidden="true">
    <div class="cursor-ring"><span class="cursor-label"></span></div>
    <div class="cursor-dot"></div>
</div>

<?php if ( is_front_page() ) : ?>
    <button class="sound-toggle sound-fab" id="soundFab" type="button" aria-pressed="false" aria-label="Turn nature sound on">
        <span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        <span class="sound-fab-tip" aria-hidden="true">Sound off</span>
    </button>
<?php endif; ?>

<!-- Header -->
<header class="site-header" id="siteHeader">
    <div class="wrapper">
        <nav class="main-nav" aria-label="Primary">
            <a class="nav-link<?php echo is_front_page() ? ' is-active' : ''; ?>" href="<?php echo turtle_pond_anchor( 'top' ); ?>">Home</a>
            <a class="nav-link" href="<?php echo turtle_pond_anchor( 'welcome' ); ?>">Turtle Pond</a>
            <a class="nav-link" href="<?php echo turtle_pond_anchor( 'stay' ); ?>">Accommodation</a>
            <a class="nav-link" href="<?php echo turtle_pond_anchor( 'location' ); ?>">Discover the Wild</a>
        </nav>

        <a class="logo" href="<?php echo turtle_pond_anchor( 'top' ); ?>" aria-label="Turtle Pond Wilpattu, home">
            <img src="<?php echo turtle_pond_image( 'logo.webp' ); ?>" alt="Turtle Pond Wilpattu" width="166" height="76">
        </a>

        <div class="actions">
            <a class="call" href="tel:+9401145545555"><span>Call</span>+94 011 455 45555</a>
            <a class="enquire" href="<?php echo turtle_pond_anchor( 'contact' ); ?>">Enquire</a>
            <button class="menu-btn" type="button" id="menuBtn" aria-expanded="false" aria-controls="menuOverlay">
                <span>Menu</span><img src="<?php echo turtle_pond_image( 'hamburger.svg' ); ?>" width="28" height="10" alt="">
            </button>
        </div>
    </div>
</header>

<!-- Menu overlay -->
<div class="menu-overlay" id="menuOverlay" aria-hidden="true" inert>
    <nav class="menu-links" aria-label="Menu">
        <?php
        $menu_items = array(
            'top'         => 'Home',
            'welcome'     => 'Turtle Pond',
            'stay'        => 'Accommodation',
            'location'    => 'Location',
            'dining'      => 'Dining',
            'experiences' => 'Experiences',
            'journal'     => 'Journal',
            'contact'     => 'Contact',
        );

        foreach ( $menu_items as $anchor => $label ) :
            echo '<a href="' . turtle_pond_anchor( $anchor ) . '">' . esc_html( $label ) . '</a>';
        endforeach;
        ?>
    </nav>
    <a class="menu-call" href="tel:+9401145545555">Call +94 011 455 45555</a>
</div>

<!-- Gives the document its scroll height while the desktop page is smooth-scrolled -->
<div class="scroll-spacer" id="scrollSpacer"></div>

<div class="smooth-page" id="smoothPage">
