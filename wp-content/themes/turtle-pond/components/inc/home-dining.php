<?php
defined( 'ABSPATH' ) || exit;

$meals = array(
    'Breakfast' => '7:00am – 10:30am',
    'Lunch'     => '12:30pm – 15:00pm',
    'Dinner'    => '19:00pm – 22:00pm',
);

// One slide per dish, first one in front. Photos are square cut-outs of a round plate.
// 'dim' is the brightness while a dish waits behind; 'spin' is for photos taken from above.
$rice_cakes = array(
    'image' => 'dish-rice-cakes.webp',
    'alt'   => 'Sri Lankan rice cakes with curry on a white plate',
    'dim'   => 0.42,
    'spin'  => true,
);
$hoppers = array(
    'image' => 'dish-hoppers.webp',
    'alt'   => 'Egg hoppers, a Sri Lankan breakfast',
    'dim'   => 0.65,
    'spin'  => false,
);

// Only two dishes are photographed so far, so they repeat to fill the four slides.
$dishes = array( $rice_cakes, $hoppers, $rice_cakes, $hoppers );

// The same slider is printed twice: a dimmed one behind the palm and the hours, and a bright one in front.
$layers = array( 'behind', 'front' );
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
            <?php
            foreach ( $layers as $layer ) :
            ?>
                <div class="plates plates-<?php echo $layer; ?>" data-speed="-0.06"<?php echo 'behind' === $layer ? ' aria-hidden="true"' : ''; ?>>
                    <div class="plates-reveal" data-reveal="scale" data-delay="<?php echo 'behind' === $layer ? 120 : 200; ?>">
                        <div class="dining-slider owl-carousel">
                            <?php
                            // Reversed, so the plates move from the back to the front
                            foreach ( array_reverse( $dishes ) as $dish ) :
                            ?>
                                <div class="dish<?php echo $dish['spin'] ? ' is-spinning' : ''; ?>"<?php echo 'front' === $layer ? ' data-cursor="Taste"' : ''; ?>>
                                    <img src="<?php echo turtle_pond_image( $dish['image'] ); ?>" alt="<?php echo 'front' === $layer ? esc_attr( $dish['alt'] ) : ''; ?>" style="--dim: <?php echo esc_attr( $dish['dim'] ); ?>">
                                </div>
                            <?php
                            endforeach;
                            ?>
                        </div>
                    </div>
                </div>
            <?php
            endforeach;
            ?>
            <div class="palm-clip">
                <div class="palm-box" data-speed="0.08">
                    <img class="palm" data-palm src="<?php echo turtle_pond_image( 'palm-1.webp' ); ?>" alt="" width="1458" height="1183">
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
