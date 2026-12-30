<?php
defined( 'ABSPATH' ) || exit;

$experiences = array(
    array(
        'image' => 'exp-01.webp',
        'alt'   => 'Ceylon leopard in profile',
        'tag'   => 'Safari',
        'title' => 'Follow The Wild Leopard Trail',
        'desc'  => 'Discover the elusive Sri Lankan leopard and explore its natural habitat on an unforgettable...',
        'time'  => '05:30',
        'meta'  => array( '4 Hrs', 'Open Jeep' ),
        'class' => 'photo-full',
    ),
    array(
        'image' => 'exp-02.webp',
        'alt'   => 'Misty forest canopy in Wilpattu',
        'tag'   => 'Nature',
        'title' => 'Rediscover The Natural',
        'desc'  => 'Discover the elusive Sri Lankan leopard and explore its natural habitat on an unforgettable...',
        'time'  => '05:30',
        'meta'  => array( '3 Hrs', 'Open Jeep' ),
        'class' => 'photo-full photo-flip',
    ),
    array(
        'image' => 'exp-04.webp',
        'alt'   => 'Sundowner drinks on the deck',
        'tag'   => 'Sundowner',
        'title' => 'Sundowners at Dusk',
        'desc'  => 'Drinks and short eats on the deck as the forest turns gold.',
        'time'  => '17:30',
        'meta'  => array( '1.5 Hrs', 'Drinks included' ),
        'class' => '',
    ),
    array(
        'image' => 'exp-05.webp',
        'alt'   => 'Night sky over the forest',
        'tag'   => 'Night',
        'title' => 'Night Sounds & Stars',
        'desc'  => 'Owl calls, frog choruses and skies far from any city light.',
        'time'  => '20:30',
        'meta'  => array( '1 Hr', 'From your villa' ),
        'class' => '',
    ),
);
?>
<!-- Experiences -->
<section id="experiences" class="experiences" data-zone="experiences" data-anchor-offset="49">
    <div class="wrapper">
        <div class="palm-box" data-speed="-0.05">
            <img class="palm" data-palm src="<?php echo turtle_pond_image( 'palm-2.webp' ); ?>" alt="" width="1458" height="1458">
        </div>

        <div class="content">
            <p class="eyebrow section-no" data-reveal="up">(05)&nbsp;&nbsp;Experiences</p>
            <h2 class="common-heading" data-reveal="words">Explore the<br>Untamed</h2>
            <div class="desc" data-reveal="up" data-delay="120">
                <p>From early-morning leopard safaris to birdwatching across the villu and sundowners beneath golden skies, discover the</p>
                <p>wild beauty of Wilpattu through thoughtfully curated experiences, each guided by our knowledgeable naturalists.</p>
            </div>
            <a class="common-btn" href="#" data-reveal="up" data-delay="200">explore all experiences</a>
        </div>

        <div class="slider-wrap" data-reveal="up" data-delay="100">
            <div class="experience-slider owl-carousel" id="experienceSlider">
                <?php
                foreach ( $experiences as $index => $experience ) :
                ?>
                    <article class="item">
                        <div class="image <?php echo $experience['class']; ?>" data-cursor="Drag">
                            <img src="<?php echo turtle_pond_image( $experience['image'] ); ?>" alt="<?php echo esc_attr( $experience['alt'] ); ?>" width="690" height="440">
                            <span class="number"><?php printf( '%02d', $index + 1 ); ?></span>
                        </div>
                        <div class="card">
                            <p class="tag"><?php echo esc_html( $experience['tag'] ); ?></p>
                            <h3 class="title"><?php echo esc_html( $experience['title'] ); ?></h3>
                            <p class="card-desc"><?php echo esc_html( $experience['desc'] ); ?></p>
                            <div class="meta">
                                <p><b><?php echo esc_html( $experience['time'] ); ?></b>&nbsp;&nbsp;·&nbsp;&nbsp;<?php echo implode( '&nbsp;&nbsp;·&nbsp;&nbsp;', array_map( 'esc_html', $experience['meta'] ) ); ?></p>
                                <a href="#">Discover</a>
                            </div>
                        </div>
                    </article>
                <?php
                endforeach;
                ?>
            </div>
        </div>

        <div class="progress" data-reveal="fade"><span id="expFill"></span></div>

        <div class="slider-nav">
            <p class="slider-count" id="expCount">01 / 04</p>
            <button class="round-btn prev" type="button" id="expPrev" aria-label="Previous experience"><img src="<?php echo turtle_pond_image( 'chev-prev.svg' ); ?>" width="20" height="20" alt=""></button>
            <button class="round-btn next" type="button" id="expNext" aria-label="Next experience"><img src="<?php echo turtle_pond_image( 'chev-5.svg' ); ?>" width="20" height="20" alt=""></button>
        </div>
    </div>
</section>
