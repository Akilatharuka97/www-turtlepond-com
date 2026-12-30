<?php
defined( 'ABSPATH' ) || exit;

$stories = array(
    array(
        'class' => 'story-large',
        'image' => 'journal-01.webp',
        'video' => 'journal-01-leopard.mp4',
        'alt'   => 'Leopard looking over its shoulder',
        'tag'   => 'Field notes',
        'date'  => '08 Dec 2026',
        'title' => 'Into the World of<br>Leopards',
        'desc'  => 'Discover the elusive beauty of the Sri Lankan leopard and the thrill of encountering this magnificent predator in its natural habitat.',
        'delay' => 0,
    ),
    array(
        'class' => 'story-top',
        'image' => 'journal-02.webp',
        'alt'   => 'Green bee-eater on a branch',
        'tag'   => 'Habitat',
        'date'  => '29 Nov 2026',
        'title' => 'Birds Beyond the<br>Forest',
        'delay' => 120,
    ),
    array(
        'class' => 'story-tall',
        'image' => 'journal-05.webp',
        'alt'   => 'Dinner under golden skies',
        'tag'   => 'Field notes',
        'date'  => '02 Nov 2026',
        'title' => 'Evenings Beneath<br>Golden Skies',
        'delay' => 160,
    ),
    array(
        'class' => 'story-small story-small-left',
        'image' => 'journal-03.webp',
        'alt'   => 'Lotus flowers in morning mist',
        'tag'   => 'Encounters',
        'date'  => '14 Nov 2026',
        'title' => 'Finding Stillness<br>in Nature',
        'delay' => 0,
    ),
    array(
        'class' => 'story-small story-small-right',
        'image' => 'journal-04.webp',
        'alt'   => 'Leopard in the undergrowth',
        'tag'   => 'Encounters',
        'date'  => '14 Nov 2026',
        'title' => "Following Nature's Rhythm",
        'delay' => 100,
    ),
);
?>
<!-- Journal -->
<section id="journal" class="journal" data-anchor-offset="62">
    <div class="wrapper">
        <div class="content">
            <p class="eyebrow section-no" data-reveal="up">(06)&nbsp;&nbsp;Journal</p>
            <h2 class="common-heading" data-reveal="words">Notes From<br>Nature</h2>
            <p class="desc" data-reveal="up" data-delay="120">Discover stories, insights, and inspirations from Wilpattu, exploring its wildlife, natural wonders, and the beauty of life close to nature.</p>
            <a class="common-btn" href="#" data-reveal="up" data-delay="200">Explore Our Stories</a>
        </div>

        <!-- Grid on desktop, Owl slider below 1200px -->
        <div class="journal-slider" id="journalSlider">
            <?php
            foreach ( $stories as $story ) :
            ?>
                <a class="story <?php echo $story['class']; ?>" href="#" data-reveal="clip" data-delay="<?php echo $story['delay']; ?>" data-cursor="Read">
                    <span class="story-media">
                        <?php
                        if ( ! empty( $story['video'] ) ) :
                            echo '<video class="bg-video" src="' . turtle_pond_video( $story['video'] ) . '" poster="' . turtle_pond_image( $story['image'] ) . '" autoplay muted loop playsinline preload="metadata" aria-label="' . esc_attr( $story['alt'] ) . '"></video>';
                        else :
                            echo '<img src="' . turtle_pond_image( $story['image'] ) . '" alt="' . esc_attr( $story['alt'] ) . '">';
                        endif;
                        ?>
                    </span>
                    <span class="story-shade"></span>
                    <span class="story-tag"><?php echo esc_html( $story['tag'] ); ?></span>
                    <span class="story-content">
                        <span class="story-date"><?php echo esc_html( $story['date'] ); ?></span>
                        <span class="story-title"><?php echo wp_kses( $story['title'], array( 'br' => array() ) ); ?></span>
                        <?php
                        if ( ! empty( $story['desc'] ) ) :
                            echo '<span class="story-desc">' . esc_html( $story['desc'] ) . '</span>';
                            echo '<span class="story-more">Read story</span>';
                        endif;
                        ?>
                    </span>
                </a>
            <?php
            endforeach;
            ?>
        </div>

        <div class="dash-line"></div>
    </div>
</section>
