<?php
/**
 * Home page: header.
 *
 * @package Turtle_Pond
 */

defined( 'ABSPATH' ) || exit;
?>
<!-- Custom cursor (desktop only) -->
<div class="cursor" aria-hidden="true">
  <div class="cursor__ring"><span class="cursor__label"></span></div>
  <div class="cursor__dot"></div>
</div>

<!-- Fixed header (scaled to the 1920 design grid by JS) -->
<button class="sound-toggle sound-fab" id="soundFab" type="button" aria-pressed="false" aria-label="Turn nature sound on">
  <span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
  <span class="sound-fab__tip" aria-hidden="true">Sound off</span>
</button>

<header class="site-header" id="siteHeader">
  <div class="site-header__bg"></div>
  <a class="site-logo" href="#top" aria-label="Turtle Pond Wilpattu, back to top">
    <img src="<?php echo turtle_pond_asset( 'logo.webp' ); ?>" alt="Turtle Pond Wilpattu" width="166" height="76">
  </a>
  <nav class="site-header__nav" aria-label="Primary">
    <a class="nav-link is-active" href="#top" style="left:243px">Home</a>
    <a class="nav-link" href="#welcome" style="left:307px">Turtle Pond</a>
    <a class="nav-link" href="#stay" style="left:405px">Accommodation</a>
    <a class="nav-link" href="#location" style="left:533px">Discover the Wild</a>
  </nav>
  <div class="site-header__actions">
    <a class="hdr-call" href="tel:+9401145545555"><span class="hdr-call__k">Call</span>+94 011 455 45555</a>
    <span class="hdr-sep" style="left:176px"></span>
    <a class="hdr-enquire" href="#contact" style="left:196px">Enquire</a>
    <span class="hdr-sep" style="left:278px"></span>
    <button class="hdr-menu" type="button" id="menuBtn" aria-expanded="false" aria-controls="menuOverlay" style="left:298px">
      <span>Menu</span><img src="<?php echo turtle_pond_asset( 'hamburger.svg' ); ?>" width="28" height="10" alt="">
    </button>
  </div>
</header>

<!-- Menu overlay -->
<div class="menu-overlay" id="menuOverlay" aria-hidden="true">
  <nav class="menu-overlay__nav" aria-label="Menu">
    <a href="#top">Home</a><a href="#welcome">Turtle Pond</a><a href="#stay">Accommodation</a>
    <a href="#location">Location</a><a href="#dining">Dining</a><a href="#experiences">Experiences</a>
    <a href="#journal">Journal</a><a href="#contact">Contact</a>
  </nav>
</div>

<!-- Spacer gives the document its native scroll height; the page itself is rendered fixed and smooth-scrolled -->
<div class="scroll-spacer" id="scrollSpacer"></div>
