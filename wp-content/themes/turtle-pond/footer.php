<?php defined( 'ABSPATH' ) || exit; ?>

<!-- Footer -->
<footer id="contact" class="site-footer" data-zone="footer" data-anchor-offset="6">
    <div class="wrapper">
        <!-- Water surface: the ripples follow the cursor -->
        <canvas class="water" id="rippleCanvas"></canvas>

        <div class="leaf leaf-right" data-speed="0.05">
            <div class="float" data-float="leaf"><img src="<?php echo turtle_pond_image( 'lotus-leaf.webp' ); ?>" alt="" width="810" height="540"></div>
        </div>
        <div class="leaf leaf-left" data-speed="0.04">
            <div class="float" data-float="leaf"><img src="<?php echo turtle_pond_image( 'lotus-leaf.webp' ); ?>" alt="" width="479" height="319"></div>
        </div>

        <div class="line line-solid"></div>
        <div class="line line-dashed"></div>

        <div class="turtle">
            <div class="float" data-float="turtle"><img src="<?php echo turtle_pond_image( 'turtle-footer.webp' ); ?>" alt="Turtle swimming" width="299" height="303"></div>
        </div>

        <div class="cta">
            <p class="eyebrow section-no" data-reveal="up">(07)&nbsp;&nbsp;Stay with us</p>
            <h2 class="common-heading" data-reveal="words">Until we meet in<br>the wild</h2>
            <a class="yellow-btn" href="<?php echo turtle_pond_anchor( 'top' ); ?>" data-reveal="up" data-delay="150">Book your stay</a>
            <a class="common-btn" href="<?php echo turtle_pond_anchor( 'top' ); ?>" data-reveal="up" data-delay="200">Plan Your Escape</a>
        </div>

        <div class="footer-cols">
            <div class="col-newsletter" data-reveal="up">
                <p class="footer-title">Newsletter</p>
                <p class="desc">Get the latest stories and updates from Turtle Pond.</p>
                <form class="newsletter" onsubmit="this.classList.add('is-done');return false">
                    <label class="sr-only" for="nlEmail">Email address</label>
                    <input id="nlEmail" type="email" placeholder="Email address" required>
                    <button type="submit">Subscribe</button>
                </form>
            </div>

            <div class="col-contact" data-reveal="up" data-delay="80">
                <p class="footer-title">Contact</p>
                <p class="address">Turtle Pond, Wilpattu North Western<br>Province, Sri Lanka.</p>
                <a class="mail" href="mailto:reservations@turtlepond.lk">reservations@turtlepond.lk</a>
                <p class="hotline">Hotline: <a href="tel:+94777326382">+94 77 732 6382</a></p>
            </div>

            <div class="col-explore" data-reveal="up" data-delay="140">
                <p class="footer-title">Explore</p>
                <ul>
                    <li><a href="<?php echo turtle_pond_anchor( 'top' ); ?>">Home</a></li>
                    <li><a href="<?php echo turtle_pond_anchor( 'welcome' ); ?>">Turtle Pond</a></li>
                    <li><a href="<?php echo turtle_pond_anchor( 'dining' ); ?>">Dining</a></li>
                    <li><a href="<?php echo turtle_pond_anchor( 'stay' ); ?>">Accommodation</a></li>
                </ul>
                <ul>
                    <li><a href="<?php echo turtle_pond_anchor( 'welcome' ); ?>">Turtle Pond</a></li>
                    <li><a href="<?php echo turtle_pond_anchor( 'experiences' ); ?>">Experience</a></li>
                    <li><a href="<?php echo turtle_pond_anchor( 'journal' ); ?>">Online Journal</a></li>
                    <li><a href="#">Careers</a></li>
                </ul>
            </div>

            <div class="col-follow" data-reveal="up" data-delay="200">
                <p class="footer-title">Follow</p>
                <a href="#" target="_blank" rel="noopener">Instagram <span>↗</span></a>
                <a href="#" target="_blank" rel="noopener">Facebook <span>↗</span></a>
                <a href="#" target="_blank" rel="noopener">Booking.com <span>↗</span></a>
            </div>
        </div>

        <div class="wordmark"><p data-reveal="rise">turtle pond</p></div>

        <div class="legal">
            <p>© 2026 Turtle Pond Wilpattu&nbsp;&nbsp;·&nbsp;&nbsp;All rights reserved</p>
            <div class="legal-links"><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Cookies</a></div>
            <p>8.45° N&nbsp;&nbsp;·&nbsp;&nbsp;80.01° E&nbsp;&nbsp;·&nbsp;&nbsp;Wilpattu</p>
        </div>
    </div>
</footer>

</div><!-- .smooth-page -->

<?php wp_footer(); ?>
</body>
</html>
