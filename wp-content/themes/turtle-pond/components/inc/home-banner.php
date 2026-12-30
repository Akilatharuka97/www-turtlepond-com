<?php defined( 'ABSPATH' ) || exit; ?>
<!-- Banner -->
<section id="top" class="banner">
    <div class="wrapper">
        <div class="media">
            <div class="media-layer" data-hero-layer>
                <video class="bg-video" src="<?php echo turtle_pond_video( 'hero-leopard.mp4' ); ?>" poster="<?php echo turtle_pond_image( 'hero.webp' ); ?>" autoplay muted loop playsinline preload="auto" aria-label="Ceylon leopard climbing a tree in Wilpattu" width="1920" height="1080"></video>
            </div>
            <div class="shade shade-left"></div>
            <div class="shade shade-bottom"></div>
        </div>

        <div class="grid-line" data-reveal="line"></div>
        <div class="scroll-cue"></div>
        <p class="scroll-text">scroll to explore</p>

        <div class="content">
            <div class="title-wrap" data-speed="0.18">
                <h1 class="title">
                    <span class="title-white" data-reveal="words">Into Wild</span>
                    <span class="title-yellow" data-reveal="words" data-delay="150">heaven</span>
                </h1>
            </div>
            <p class="desc" data-reveal="up" data-delay="350" data-speed="0.12">Escape into nature and embrace the beauty of the wild, surrounded moremipsume endless mopostion.</p>
        </div>

        <form class="booking" data-reveal="up" data-delay="500" onsubmit="return false">
            <button type="button" class="field check-in">
                <span class="label">Check in</span>
                <span class="value"><span>11</span> Nov</span>
                <img class="chevron" src="<?php echo turtle_pond_image( 'chevron-down.svg' ); ?>" width="11" height="6" alt="">
            </button>
            <button type="button" class="field check-out">
                <span class="label">Check Out</span>
                <span class="value"><span>14</span> Nov</span>
                <img class="chevron" src="<?php echo turtle_pond_image( 'chevron-down.svg' ); ?>" width="11" height="6" alt="">
            </button>
            <button type="button" class="field guests">
                <span class="label">Guests</span>
                <span class="value"><span>1</span> Adult / <span>1</span> Child</span>
                <img class="chevron" src="<?php echo turtle_pond_image( 'chevron-down.svg' ); ?>" width="11" height="6" alt="">
            </button>
            <label class="promo">
                <span class="sr-only">Promo code</span>
                <input type="text" placeholder="Promo code" autocomplete="off">
            </label>
            <button type="submit" class="book">
                <span>book</span><img src="<?php echo turtle_pond_image( 'book-arrow.svg' ); ?>" width="9" height="5" alt="">
            </button>
        </form>

        <div class="slide-counter" data-reveal="up" data-delay="600">
            <span class="number might">.01</span><span class="total">/ 04</span>
        </div>

        <a class="fact-card" href="#location" data-reveal="up" data-delay="250" data-speed="0.1">
            <span class="fact-title">Guardian of The Forest</span>
            <span class="fact-arrow">↗</span>
            <span class="fact-key">Body length</span>
            <span class="fact-value"><span class="might">1.27</span><span class="unit">m</span></span>
            <span class="fact-dash"></span>
            <span class="fact-name">Ceylon Leopard</span>
        </a>

        <button class="sound-toggle banner-sound" id="soundToggle" type="button" aria-pressed="true" data-reveal="up" data-delay="700">
            <span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
            <span class="sound-label">Sound on</span>
        </button>
    </div>
</section>
