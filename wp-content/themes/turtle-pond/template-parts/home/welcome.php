<?php
/**
 * Home page: welcome.
 *
 * @package Turtle_Pond
 */

defined( 'ABSPATH' ) || exit;
?>
  <!-- ===================== WELCOME (1080 – 2050) ===================== -->
  <section id="welcome" class="sec" data-zone="welcome">
    <p class="a eyebrow" style="left:243px;top:1231px;color:#efe8dacc" data-reveal="up">(01)&nbsp;&nbsp;Welcome</p>

    <p class="a eyebrow eyebrow--semi" style="left:1213px;top:1231px;color:#a9bd93" data-reveal="up">Discover Your Wild Escape</p>
    <div class="a body-copy" style="left:1213px;top:1284px;width:421px" data-reveal="up" data-delay="120">
      <p>Discover a hidden retreat surrounded by the untamed beauty of Wilpattu. With handcrafted villas nestled</p>
      <p>along the forest edge, experience the wonders of wildlife, peaceful moments, and the magic of nature.</p>
    </div>
    <a class="a cta-link cta-link--semi" href="#stay" style="left:1214px;top:1427px;color:#efe8da" data-reveal="up" data-delay="200">Discover our resorts</a>

    <!-- Band: villu photo + stats -->
    <div class="a band" style="left:243px;top:1560px;width:1677px;height:400px" data-reveal="clip">
      <div class="a" style="left:0;top:0;width:717px;height:400px;border:1px solid #a9bd930f">
        <img class="fill" src="<?php echo turtle_pond_asset( 'villu.webp' ); ?>" alt="Lily pads with water droplets on the villu" width="717" height="400">
      </div>
      <div class="a" style="left:717px;top:0;width:960px;height:400px;background:#f2c12e;border:1px solid #a9bd9380"></div>
      <div class="a" style="left:1195px;top:30px;width:240px;height:340px;border:1px solid #0a0d0814;border-radius:5px;overflow:hidden">
        <img class="fill" style="object-fit:cover" src="<?php echo turtle_pond_asset( 'deer.webp' ); ?>" alt="Leopard resting on a rock" width="240" height="340">
      </div>
      <div class="a stats" style="left:944px;top:76px">
        <div class="stat"><p class="stat__v f-vida" data-count="141" data-suffix="K">141K</p><p class="stat__l" style="width:213px;font-size:15px;letter-spacing:-.6px">Hectares of Untamed Wildlife Right Outside</p></div>
        <div class="stat"><p class="stat__v f-vida" data-count="7" data-pad="2">07</p><p class="stat__l" style="white-space:nowrap">Villas Immersed in Nature</p></div>
      </div>
      <img class="a" src="<?php echo turtle_pond_asset( 'line-6.svg' ); ?>" alt="" style="left:742px;top:219.5px;width:414px;height:1px;transform:rotate(180deg)">
    </div>

    <!-- Lotus leaf (behind heading) -->
    <div class="a" style="left:532px;top:1229px;width:569.36px;height:493.04px" data-speed="0.06">
      <div class="welcome-lotus" data-follow="lotus">
        <div class="center-rot" style="width:479px;height:319px;transform:translate(-50%,-50%) rotate(25.29deg)">
          <img class="fill" style="object-fit:cover" src="<?php echo turtle_pond_asset( 'lotus-leaf.webp' ); ?>" alt="" width="479" height="319">
        </div>
      </div>
    </div>

    <p class="a fig-tag" style="left:243px;top:1990px" data-reveal="up"><span style="color:#f2c12e;font-weight:500">Fig. 02</span><span style="color:#f5f1ead9;font-weight:600">Indian black turtle</span></p>

    <h2 class="a display" style="left:591px;top:1223px;width:522px;font-size:90px;line-height:74px;letter-spacing:-7.2px;color:#fff" data-reveal="words">Find Peace<br>In Wild</h2>

    <!-- Welcome turtle (drifts smoothly with the scroll) -->
    <div class="a" style="left:429px;top:1161px;width:775.42px;height:891.61px">
      <div class="welcome-turtle" id="welcomeTurtle">
        <div class="welcome-turtle__shadow">
          <div class="center-rot" style="width:562.104px;height:749.472px;transform:translate(-50%,-50%) rotate(161.01deg) scaleY(-1)">
            <img class="fill" style="object-fit:cover" src="<?php echo turtle_pond_asset( 'turtle-welcome.webp' ); ?>" alt="Indian black turtle" width="562" height="749">
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Long grid lines -->
  <div class="a gridline" style="left:600px;top:0;height:1945px;background:#f5f1ea14"></div>
  <div class="a gridline" style="left:1677px;top:0;height:1960px;background:#f5f1ea29"></div>
