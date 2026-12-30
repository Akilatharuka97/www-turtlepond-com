<?php
defined( 'ABSPATH' ) || exit;

$meals = array(
    'Breakfast' => '7:00am – 10:30am',
    'Lunch'     => '12:30pm – 15:00pm',
    'Dinner'    => '19:00pm – 22:00pm',
);

// One slide per dish. Swap in a photo for each dish when they are ready.
$dishes = array(
    array( 'plate.webp', 'Sri Lankan rice cakes with curry on a white plate' ),
    array( 'plate.webp', 'Sri Lankan rice cakes with curry on a white plate' ),
    array( 'plate.webp', 'Sri Lankan rice cakes with curry on a white plate' ),
    array( 'plate.webp', 'Sri Lankan rice cakes with curry on a white plate' ),
);
?>
<!-- Dining -->
<section id="dining" class="dining" data-zone="dining" data-anchor-offset="79">
    <div class="wrapper">
        <div class="content">
            <p class="eyebrow section-no" data-reveal="up">(04)&nbsp;&nbsp;Dining</p>
            <h2 class="common-heading" data-reveal="words">In The Wild<br>Meal<br>Matters</h2>
            <div class="desc" data-reveal="up" data-delay="120">
                <p>Experience authentic Sri Lankan dining inspired by local flavours and traditions, surrounded</p>
                <p>by the sights and sounds of Wilpattu's wild beauty. A memorable uniqu taste of the island, served close to nature.</p>
            </div>
            <div class="btn-group" data-reveal="up" data-delay="200">
                <a class="yellow-btn" href="#contact">Reserve a Table</a>
                <a class="common-btn" href="#">See the menu</a>
            </div>
        </div>

        <div class="visual">
            <div class="orbit" data-reveal="fade">
                <img src="<?php echo turtle_pond_image( 'orbit-ring.webp' ); ?>" alt="" width="600" height="600">
            </div>
            <img class="disc" src="<?php echo turtle_pond_image( 'disc-yellow.svg' ); ?>" alt="" data-reveal="scale">
            <div class="hoppers" data-reveal="scale" data-delay="120">
                <img src="<?php echo turtle_pond_image( 'hoppers.webp' ); ?>" alt="Egg hoppers, a Sri Lankan breakfast">
            </div>
            <div class="palm-clip">
                <div class="palm-box" data-speed="0.08">
                    <img class="palm" data-palm src="<?php echo turtle_pond_image( 'palm-1.webp' ); ?>" alt="" width="1458" height="1183">
                </div>
            </div>
            <div class="plate-box" data-speed="-0.06">
                <div class="plate-reveal" data-reveal="scale" data-delay="200" data-cursor="Taste">
                    <div class="plate" id="plate">
                        <div class="dining-slider owl-carousel" id="diningSlider">
                            <?php
                            foreach ( $dishes as $dish ) :
                            ?>
                                <div class="item">
                                    <div class="plate-spin">
                                        <img src="<?php echo turtle_pond_image( $dish[0] ); ?>" alt="<?php echo esc_attr( $dish[1] ); ?>">
                                    </div>
                                </div>
                            <?php
                            endforeach;
                            ?>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="slider-nav" data-reveal="up">
            <p class="slider-count" id="diningCount">01 / 04</p>
            <button class="round-btn prev" type="button" id="diningPrev" aria-label="Previous dish"><img src="<?php echo turtle_pond_image( 'chev-1.svg' ); ?>" width="20" height="20" alt=""></button>
            <button class="round-btn next" type="button" id="diningNext" aria-label="Next dish"><img src="<?php echo turtle_pond_image( 'chev-2.svg' ); ?>" width="20" height="20" alt=""></button>
        </div>

        <div class="meals" data-reveal="up" data-delay="200">
            <?php
            foreach ( $meals as $meal => $time ) :
            ?>
                <div class="meal">
                    <p class="meal-name"><?php echo esc_html( $meal ); ?></p>
                    <p class="meal-time"><?php echo esc_html( $time ); ?></p>
                </div>
            <?php
            endforeach;
            ?>
        </div>
    </div>
</section>
