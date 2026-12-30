<?php
defined( 'ABSPATH' ) || exit;

$villas = array(
    array(
        'image'       => 'villa1.webp',
        'alt'         => 'Hidden Wild Haven villa among the trees',
        'type'        => 'Deluxe Villa',
        'name'        => 'Hidden Wild Haven',
        'description' => 'Reconnect with nature in a welcoming villa featuring comfortable living spaces modern amenities and a serene...',
        'adults'      => '4 adults',
        'children'    => '2 Children',
        'size'        => '280 m²',
        'setting'     => 'Raised Deck',
    ),
    array(
        'image'       => 'villa2.webp',
        'alt'         => 'Forest Edge Cabana A-frame at sunset',
        'type'        => 'One Bedroom Villa',
        'name'        => 'Forest Edge Cabana',
        'description' => 'Unwind in a private cabana designed for peaceful moments, offering modern comforts and a closer connection to the wilderness...',
        'adults'      => '2 adults',
        'children'    => '2 Children',
        'size'        => '42 m²',
        'setting'     => 'Forest Floor + Deck',
    ),
);
?>
<!-- Stay -->
<section id="stay" class="stay" data-anchor-offset="-10">
    <div class="wrapper">
        <p class="eyebrow section-no" data-reveal="up">(02)&nbsp;&nbsp;Stay</p>
        <h2 class="common-heading" data-reveal="words">Escape Meets<br>Nature</h2>
        <p class="desc" data-reveal="up" data-delay="150">Discover thoughtfully designed villas nestled along the forest, where peaceful surroundings</p>

        <div class="villas">
            <?php
            foreach ( $villas as $index => $villa ) :
                $delay = $index * 120;
            ?>
                <article class="villa">
                    <a class="villa-media" href="#" data-reveal="clip" data-delay="<?php echo $delay; ?>" data-cursor="View">
                        <img src="<?php echo turtle_pond_image( $villa['image'] ); ?>" alt="<?php echo esc_attr( $villa['alt'] ); ?>" width="697" height="420">
                        <span class="villa-no"><?php printf( '%02d', $index + 1 ); ?></span>
                    </a>
                    <p class="villa-type" data-reveal="up" data-delay="<?php echo $delay; ?>"><?php echo esc_html( $villa['type'] ); ?></p>
                    <h3 class="villa-name" data-reveal="up" data-delay="<?php echo $delay + 60; ?>"><?php echo esc_html( $villa['name'] ); ?></h3>
                    <p class="desc" data-reveal="up" data-delay="<?php echo $delay + 120; ?>"><?php echo esc_html( $villa['description'] ); ?></p>
                    <div class="specs" data-reveal="up" data-delay="<?php echo $delay + 160; ?>">
                        <div class="spec">
                            <span class="spec-key">Guests</span>
                            <span class="spec-value"><?php echo esc_html( $villa['adults'] ); ?><i>l</i><?php echo esc_html( $villa['children'] ); ?></span>
                        </div>
                        <div class="spec">
                            <span class="spec-key">Size</span>
                            <span class="spec-value"><?php echo esc_html( $villa['size'] ); ?></span>
                        </div>
                        <div class="spec">
                            <span class="spec-key">Setting</span>
                            <span class="spec-value"><?php echo esc_html( $villa['setting'] ); ?></span>
                        </div>
                    </div>
                    <div class="btn-group" data-reveal="up" data-delay="<?php echo $delay + 200; ?>">
                        <a class="yellow-btn" href="#top">Check Your Dates</a>
                        <a class="common-btn" href="#">Uncover the Details</a>
                    </div>
                </article>
            <?php
            endforeach;
            ?>
        </div>
    </div>
</section>
