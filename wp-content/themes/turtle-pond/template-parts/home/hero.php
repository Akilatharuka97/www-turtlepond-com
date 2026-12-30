<?php
/**
 * Home page: hero.
 *
 * @package Turtle_Pond
 */

defined( 'ABSPATH' ) || exit;
?>
  <!-- ===================== HERO (0 – 1080) ===================== -->
  <section id="top" class="sec">
    <div class="a hero-media" style="left:0;top:0;width:1920px;height:1080px">
      <div class="hero-media__layer" data-hero-layer>
        <video class="fill bg-video" src="<?php echo turtle_pond_asset( 'hero-leopard.mp4' ); ?>" poster="<?php echo turtle_pond_asset( 'hero.webp' ); ?>" autoplay muted loop playsinline preload="auto" aria-label="Ceylon leopard climbing a tree in Wilpattu" width="1920" height="1080"></video>
      </div>
      <div class="fill" style="background-image:linear-gradient(90deg,rgba(18,35,26,.2) 0%,rgba(18,35,26,.2) 100%),linear-gradient(90deg,rgba(10,18,13,.82) 0%,rgba(10,18,13,.55) 38%,rgba(10,18,13,0) 70.673%)"></div>
      <div class="fill" style="background-image:linear-gradient(180deg,rgba(10,18,13,.6) 0%,rgba(10,18,13,0) 16%,rgba(10,18,13,0) 57.692%,#12231a 100%)"></div>
    </div>

    <div class="a gridline" style="left:960px;top:0;height:1080px;background:#f5f1ea29" data-reveal="line"></div>
    <div class="a gridline scroll-cue" style="left:960px;top:970px;height:110px;background:#f5f1ea80"></div>
    <p class="a t-scroll" style="left:960.5px;top:933px">scroll to explore</p>

    <div class="a hero-title-wrap" style="left:676px;top:495px;width:569px" data-speed="0.18">
      <h1 class="hero-title">
        <span class="hero-title__l1" data-reveal="words">Into Wild</span>
        <span class="hero-title__l2" data-reveal="words" data-delay="150">heaven</span>
      </h1>
    </div>
    <p class="a hero-sub" style="left:718.5px;top:708px;width:483px" data-reveal="up" data-delay="350" data-speed="0.12">Escape into nature and embrace the beauty of the wild, surrounded moremipsume endless mopostion.</p>

    <!-- Booking bar -->
    <form class="a booking" style="left:424px;top:790px;width:1073px;height:100px" data-reveal="up" data-delay="500" onsubmit="return false">
      <button type="button" class="booking__field" style="left:48px;width:172px">
        <span class="booking__label">Check in</span>
        <span class="booking__value"><span class="f-vida">11</span> Nov</span>
        <img class="booking__chev" src="<?php echo turtle_pond_asset( 'chevron-down.svg' ); ?>" width="11" height="6" alt="" style="left:141px">
      </button>
      <span class="booking__div" style="left:220px"></span>
      <button type="button" class="booking__field" style="left:240px;width:180px">
        <span class="booking__label">Check Out</span>
        <span class="booking__value"><span class="f-vida">14</span> Nov</span>
        <img class="booking__chev" src="<?php echo turtle_pond_asset( 'chevron-down.svg' ); ?>" width="11" height="6" alt="" style="left:168px">
      </button>
      <span class="booking__div" style="left:440px"></span>
      <button type="button" class="booking__field" style="left:460px;width:180px">
        <span class="booking__label">Guests</span>
        <span class="booking__value"><span class="f-vida">1</span> Adult / <span class="f-vida">1</span> Child</span>
        <img class="booking__chev" src="<?php echo turtle_pond_asset( 'chevron-down.svg' ); ?>" width="11" height="6" alt="" style="left:170px">
      </button>
      <span class="booking__div" style="left:661px"></span>
      <label class="booking__promo"><span class="sr-only">Promo code</span><input type="text" placeholder="Promo code" autocomplete="off"></label>
      <button type="submit" class="booking__book">
        <span>book</span><img src="<?php echo turtle_pond_asset( 'book-arrow.svg' ); ?>" width="9" height="5" alt="">
      </button>
    </form>

    <div class="a slide-counter" style="left:1587px;top:683px" data-reveal="up" data-delay="600">
      <span class="slide-counter__n f-might">.01</span><span class="slide-counter__t">/ 04</span>
    </div>

    <!-- Wildlife fact card -->
    <a class="a fact-card" href="#location" style="left:243px;top:190px" data-reveal="up" data-delay="250" data-speed="0.1">
      <span class="fact-card__title">Guardian of The Forest</span>
      <span class="fact-card__arrow">↗</span>
      <span class="fact-card__k">Body length</span>
      <span class="fact-card__v"><span class="f-might">1.27</span><span class="fact-card__u">m</span></span>
      <span class="fact-card__dash"></span>
      <span class="fact-card__name">Ceylon Leopard</span>
    </a>

    <!-- Ambient sound toggle -->
    <button class="a sound-toggle" id="soundToggle" type="button" style="left:1564px;top:927px" aria-pressed="true" data-reveal="up" data-delay="700">
      <span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      <span class="sound-toggle__label">Sound on</span>
    </button>
  </section>

  <!-- Background slabs -->
  <div class="a" style="left:0;top:1079px;width:1920px;height:3405px;background:#12231a"></div>
