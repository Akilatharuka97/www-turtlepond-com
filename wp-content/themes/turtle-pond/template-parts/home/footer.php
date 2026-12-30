<?php
/**
 * Home page: footer.
 *
 * @package Turtle_Pond
 */

defined( 'ABSPATH' ) || exit;
?>
  <!-- ===================== FOOTER (7984 – 9060) ===================== -->
  <footer id="contact" class="sec footer" data-zone="footer">
    <!-- Water surface: ripple simulation follows the cursor -->
    <div class="a footer-water" id="footerWater" style="left:0;top:7984px;width:1920px;height:1076px">
      <canvas id="rippleCanvas" class="fill"></canvas>
    </div>

    <!-- Lotus leaf (right), behind the wordmark -->
    <div class="a" style="left:1050px;top:8637px;width:810px;height:540px" data-speed="0.05">
      <div class="float" data-float="leafR">
        <img class="fill" src="<?php echo turtle_pond_asset( 'lotus-leaf.webp' ); ?>" alt="" width="810" height="540">
      </div>
    </div>

    <div class="a wordmark" style="left:244px;top:8662px;width:1676px;height:287px">
      <p class="wordmark__t" data-reveal="rise">turtle pond</p>
    </div>

    <!-- Lotus leaf (left) -->
    <div class="a" style="left:373px;top:8142px;width:569.36px;height:493.04px" data-speed="0.04">
      <div class="float" data-float="leafL">
        <div class="center-rot" style="width:479px;height:319px;transform:translate(-50%,-50%) rotate(25.29deg)">
          <img class="fill" style="object-fit:cover" src="<?php echo turtle_pond_asset( 'lotus-leaf.webp' ); ?>" alt="" width="479" height="319">
        </div>
      </div>
    </div>

    <div class="a" style="left:243px;top:7984px;width:1px;height:1049px;background:#efe8da0d"></div>
    <div class="a" style="left:1320px;top:7984px;width:1px;height:1049px;border-left:1px dashed #efe8da14"></div>

    <!-- Footer turtle (drifts smoothly with the scroll) -->
    <div class="a" style="left:617px;top:8181px;width:411.4px;height:412.58px">
      <div class="float float--turtle" data-float="turtle">
        <div class="center-rot turtle-swim" style="width:299.16px;height:302.52px">
          <img class="fill" style="object-fit:cover" src="<?php echo turtle_pond_asset( 'turtle-footer.webp' ); ?>" alt="Turtle swimming" width="299" height="303">
        </div>
      </div>
    </div>

    <p class="a eyebrow center-x" style="left:960px;top:8080px;font-size:11px;letter-spacing:1.76px;color:#f5f1eacc" data-reveal="up">(07)&nbsp;&nbsp;Stay with us</p>
    <h2 class="a display center" style="left:676px;top:8133px;width:569px;color:#efe8da;letter-spacing:-4.9px" data-reveal="words">Until we meet in<br>the wild</h2>
    <a class="a btn btn--yellow" href="#top" style="left:849px;top:8287px;width:224px;height:53px;border:1px solid #a9bd9361" data-reveal="up" data-delay="150">Book your stay</a>
    <a class="a cta-link cta-link--x center-x" href="#top" style="left:960px;top:8367px;color:#f5f1ea" data-reveal="up" data-delay="200">Plan Your Escape</a>

    <div class="a" style="left:243px;top:8429px;width:1437px;height:1px;background:#efe8da2e" data-reveal="line-x"></div>
    <div class="a" style="left:243px;top:8428px;width:48px;height:2px;background:#f2c12e"></div>

    <div class="a" style="left:243px;top:8479px" data-reveal="up">
      <p class="f-label" style="color:#f5f1eacc;font-size:11px;letter-spacing:1.76px">Newsletter</p>
      <p class="body-copy" style="position:absolute;left:0;top:28px;width:242px;line-height:21px">Get the latest stories and updates from Turtle Pond.</p>
      <form class="newsletter" style="top:84px" onsubmit="this.classList.add('is-done');return false">
        <label class="sr-only" for="nlEmail">Email address</label>
        <input id="nlEmail" type="email" placeholder="Email address" required>
        <button type="submit">Subscribe</button>
      </form>
    </div>

    <div class="a" style="left:755px;top:8478px" data-reveal="up" data-delay="80">
      <p class="f-label">Contact</p>
      <p class="f-text" style="position:absolute;top:27px;white-space:nowrap">Turtle Pond, Wilpattu North Western<br>Province, Sri Lanka.</p>
      <a class="f-text f-link" href="mailto:reservations@turtlepond.lk" style="position:absolute;left:1px;top:84px;font-weight:600;white-space:nowrap">reservations@turtlepond.lk</a>
      <p class="f-text" style="position:absolute;left:1px;top:116px;white-space:nowrap">Hotline: <a class="f-link" href="tel:+94777326382" style="font-weight:600">+94 77 732 6382</a></p>
    </div>

    <div class="a" style="left:1159px;top:8478px" data-reveal="up" data-delay="140">
      <p class="f-label">Explore</p>
      <ul class="f-list" style="top:29px">
        <li><a class="f-link" href="#top">Home</a></li><li><a class="f-link" href="#welcome">Turtle Pond</a></li>
        <li><a class="f-link" href="#dining">Dining</a></li><li><a class="f-link" href="#stay">Accommodation</a></li>
      </ul>
      <ul class="f-list" style="left:160px;top:29px">
        <li><a class="f-link" href="#welcome">Turtle Pond</a></li><li><a class="f-link" href="#experiences">Experience</a></li>
        <li><a class="f-link" href="#journal">Online Journal</a></li><li><a class="f-link" href="#">Careers</a></li>
      </ul>
    </div>

    <div class="a f-follow" style="left:1542px;top:8478px" data-reveal="up" data-delay="200">
      <p class="f-label">Follow</p>
      <a class="f-link" href="#" target="_blank" rel="noopener">Instagram <span>↗</span></a>
      <a class="f-link" href="#" target="_blank" rel="noopener">Facebook <span>↗</span></a>
      <a class="f-link" href="#" target="_blank" rel="noopener">Booking.com <span>↗</span></a>
    </div>

    <div class="a" style="left:244px;top:8678px;width:1436px;height:1px;background:#efe8da2e"></div>
    <div class="a" style="left:244px;top:8949px;width:1436px;height:1px;background:#efe8da2e"></div>

    <div class="a legal" style="left:240px;top:8977px;width:1440px">
      <p>© 2026 Turtle Pond Wilpattu&nbsp;&nbsp;·&nbsp;&nbsp;All rights reserved</p>
      <div class="legal__links"><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Cookies</a></div>
      <p>8.45° N&nbsp;&nbsp;·&nbsp;&nbsp;80.01° E&nbsp;&nbsp;·&nbsp;&nbsp;Wilpattu</p>
    </div>
  </footer>

  <div class="a" style="left:1319px;top:6618px;width:1px;height:2442px;background:#efe8da12;pointer-events:none"></div>
