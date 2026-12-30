<?php
defined( 'ABSPATH' ) || exit;

$distances = array(
    array( '4½', 'hrs', 'From Colombo by road' ),
    array( '1', 'hrs', 'From Anuradhapura' ),
    array( '10', 'min', 'To the Wilpattu park entrance' ),
);

$places = array(
    'airport'      => 'Colombo Airport',
    'colombo'      => 'Colombo',
    'anuradhapura' => 'Anuradhapura',
    'sigiriya'     => 'Sigiriya',
    'kandy'        => 'Kandy',
    'kalpitiya'    => 'Kalpitiya',
);

$towns = array(
    'jaffna'      => 'Jaffna',
    'trincomalee' => 'Trincomalee',
    'galle'       => 'Galle',
);

$degrees = array(
    'e80' => '80°E',
    'e81' => '81°E',
    'n9'  => '9°N',
    'n8'  => '8°N',
    'n7'  => '7°N',
    'n6'  => '6°N',
);
?>
<!-- Location -->
<section id="location" class="location" data-anchor-offset="120">
    <div class="wrapper">
        <div class="content">
            <p class="eyebrow section-no" data-reveal="up">(03)&nbsp;&nbsp;Location</p>
            <h2 class="common-heading" data-reveal="words">Nestled In<br>Nature</h2>
            <div class="desc" data-reveal="up" data-delay="120">
                <p>Located near Wilpattu National Park, Sri Lanka's largest national park, Turtle Pond is surrounded by natural</p>
                <p>beauty and extraordinary wildlife. The perfect starting point for exploring the wonders of Wilpattu...</p>
            </div>
            <p class="eyebrow getting-here" data-reveal="up">Getting here</p>
            <div class="distances">
                <?php
                foreach ( $distances as $index => $distance ) :
                ?>
                    <div class="distance" data-reveal="up" data-delay="<?php echo 60 + $index * 80; ?>">
                        <p class="distance-value"><span><?php echo esc_html( $distance[0] ); ?></span> <?php echo esc_html( $distance[1] ); ?></p>
                        <div class="distance-text">
                            <p><?php echo esc_html( $distance[2] ); ?></p>
                            <p class="note">Placeholder · confirm</p>
                        </div>
                    </div>
                <?php
                endforeach;
                ?>
            </div>
            <a class="common-btn" href="https://maps.google.com/?q=Wilpattu+National+Park" target="_blank" rel="noopener" data-reveal="up">Get directions</a>
        </div>

        <div class="map" data-reveal="map">
            <div class="map-frame">
                <img class="map-layer map-graticule" src="<?php echo turtle_pond_image( 'map-graticule.svg' ); ?>" alt="">
                <img class="map-layer map-sea" src="<?php echo turtle_pond_image( 'map-sea.svg' ); ?>" alt="">
                <div class="map-layer map-island"><img src="<?php echo turtle_pond_image( 'map-island.svg' ); ?>" alt="Map of Sri Lanka"></div>
                <div class="map-layer map-land"><img src="<?php echo turtle_pond_image( 'map-land.svg' ); ?>" alt=""></div>
                <img class="map-layer map-park map-park-fill" src="<?php echo turtle_pond_image( 'map-park-fill.svg' ); ?>" alt="">
                <div class="map-layer map-park map-park-hatch"><img src="<?php echo turtle_pond_image( 'map-hatch.svg' ); ?>" alt=""></div>
                <div class="map-layer map-park map-park-boundary"><img src="<?php echo turtle_pond_image( 'map-park-boundary.svg' ); ?>" alt=""></div>
                <div class="map-layer map-routes"><img src="<?php echo turtle_pond_image( 'map-routes.svg' ); ?>" alt=""></div>
                <div class="map-layer map-connector"><img src="<?php echo turtle_pond_image( 'map-loupe-connector.svg' ); ?>" alt=""></div>
                <div class="map-layer map-loupe">
                    <img class="loupe-bg" src="<?php echo turtle_pond_image( 'map-loupe-bg.svg' ); ?>" alt="">
                    <div class="loupe-content"><img src="<?php echo turtle_pond_image( 'map-loupe-content.svg' ); ?>" alt=""></div>
                    <img class="loupe-ring-inner" src="<?php echo turtle_pond_image( 'map-loupe-ring1.svg' ); ?>" alt="">
                    <img class="loupe-ring-outer" src="<?php echo turtle_pond_image( 'map-loupe-ring2.svg' ); ?>" alt="">
                </div>
                <img class="map-layer map-north" src="<?php echo turtle_pond_image( 'map-north.svg' ); ?>" alt="North">
            </div>

            <div class="map-pins">
                <?php
                foreach ( $places as $slug => $name ) :
                    $icon = 'airport' === $slug ? 'poi-active.svg' : 'poi-default.svg';
                ?>
                    <img class="pin pin-<?php echo $slug; ?>" src="<?php echo turtle_pond_image( $icon ); ?>" alt="" width="20" height="20">
                    <p class="place place-<?php echo $slug; ?>"><?php echo esc_html( $name ); ?></p>
                <?php
                endforeach;

                foreach ( $towns as $slug => $name ) :
                ?>
                    <img class="dot dot-<?php echo $slug; ?>" src="<?php echo turtle_pond_image( 'dot.svg' ); ?>" alt="" width="4" height="4">
                    <p class="place place-dim place-<?php echo $slug; ?>"><?php echo esc_html( $name ); ?></p>
                <?php
                endforeach;

                foreach ( $degrees as $slug => $name ) :
                    echo '<p class="degree degree-' . $slug . '">' . esc_html( $name ) . '</p>';
                endforeach;
                ?>

                <img class="leader leader-wilpattu" src="<?php echo turtle_pond_image( 'leader-wilpattu.svg' ); ?>" alt="">
                <p class="park-name">Wilpattu</p>
                <p class="park-meta">National park · 1,317 km²</p>

                <img class="leader leader-turtle-pond" src="<?php echo turtle_pond_image( 'leader-turtle-pond.svg' ); ?>" alt="">
                <div class="tp-marker">
                    <span class="pulse"></span><span class="pulse pulse-late"></span>
                    <img src="<?php echo turtle_pond_image( 'marker-turtle-pond.svg' ); ?>" width="44" height="44" alt="Turtle Pond location">
                </div>
                <p class="tp-name">Turtle Pond</p>
                <p class="tp-coords">8°18′ N · 80°09′ E</p>

                <p class="loupe-label loupe-label-villus">Villus</p>
                <p class="loupe-label loupe-label-gate">Park gate · 25 min</p>
                <p class="map-caption">Fig. 03  —  Wilpattu in detail</p>
                <p class="degree north-label">N</p>
                <div class="map-scale"><span></span><p>50 km</p></div>
            </div>
        </div>
    </div>
</section>
