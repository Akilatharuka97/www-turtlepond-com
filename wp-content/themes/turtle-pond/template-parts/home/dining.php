<?php
/**
 * Home page: dining.
 *
 * @package Turtle_Pond
 */

defined( 'ABSPATH' ) || exit;
?>
  <!-- ===================== DINING (4481 – 5481) ===================== -->
  <!-- Experiences glow blobs sit below the dining slab -->
  <img class="a glow" src="<?php echo turtle_pond_asset( 'ellipse-2.svg' ); ?>" alt="" style="left:969px;top:4692px;width:1906px;height:1906px">
  <img class="a glow" src="<?php echo turtle_pond_asset( 'ellipse-3.svg' ); ?>" alt="" style="left:-825px;top:5435px;width:1906px;height:1906px">
  <div class="a" style="left:0;top:4481px;width:1920px;height:1000px;background:#0b1610"></div>

  <section id="dining" class="sec" data-zone="dining">
    <p class="a eyebrow" style="left:241px;top:4630px;color:#f5f1eacc" data-reveal="up">(04)&nbsp;&nbsp;Dining</p>
    <h2 class="a display" style="left:236px;top:4685px;width:440px;color:#efe8da" data-reveal="words">In The Wild<br>Meal<br>Matters</h2>
    <div class="a body-copy" style="left:243px;top:4903px;width:350px" data-reveal="up" data-delay="120">
      <p>Experience authentic Sri Lankan dining inspired by local flavours and traditions, surrounded</p>
      <p>by the sights and sounds of Wilpattu's wild beauty. A memorable uniqu taste of the island, served close to nature.</p>
    </div>
    <div class="a actions" style="left:243px;top:5073px" data-reveal="up" data-delay="200">
      <a class="btn btn--yellow" href="#contact" style="padding:18px 40px">Reserve a Table</a>
      <a class="cta-link" href="#" style="color:#f5f1ea">See the menu</a>
    </div>

    <div class="a" style="left:620px;top:4577px;width:600px;height:600px" data-reveal="fade">
      <img class="fill orbit" src="<?php echo turtle_pond_asset( 'orbit-ring.webp' ); ?>" alt="" width="600" height="600">
    </div>
    <img class="a" src="<?php echo turtle_pond_asset( 'disc-yellow.svg' ); ?>" alt="" style="left:680px;top:4637px;width:480px;height:480px" data-reveal="scale">
    <div class="a hoppers" style="left:938px;top:4637px;width:480px;height:480px" data-reveal="scale" data-delay="120">
      <img class="a" src="<?php echo turtle_pond_asset( 'hoppers.webp' ); ?>" alt="Egg hoppers, a Sri Lankan breakfast" style="left:-0.42%;top:-0.42%;width:100.84%;height:100.84%">
    </div>
    <div class="a meals" style="left:771px;top:4790px;width:357px" data-reveal="up" data-delay="200">
      <div class="meal"><p class="meal__n">Breakfast</p><p class="meal__t">7:00am – 10:30am</p></div>
      <div class="meal"><p class="meal__n">Lunch</p><p class="meal__t">12:30pm – 15:00pm</p></div>
      <div class="meal"><p class="meal__n">Dinner</p><p class="meal__t">19:00pm – 22:00pm</p></div>
    </div>

    <!-- Palm fronds (cursor reactive) -->
    <!-- clip box keeps the frond's cut edge aligned with the end of the dark dining slab while it parallaxes -->
    <div class="a" style="left:0;top:3900px;width:1920px;height:1581px;overflow:hidden;pointer-events:none">
      <div class="a" style="left:462px;top:398px;width:1458px;height:1183px" data-speed="0.08">
        <div class="palm" data-palm="1"><img class="fill" src="<?php echo turtle_pond_asset( 'palm-1.webp' ); ?>" alt="" width="1458" height="1183"></div>
      </div>
    </div>
    <div class="a" style="left:841px;top:5059px;width:1458px;height:1458px" data-speed="-0.05">
      <div class="palm" data-palm="2"><img class="fill" src="<?php echo turtle_pond_asset( 'palm-2.webp' ); ?>" alt="" width="1458" height="1458"></div>
    </div>

    <!-- The plate: endless slow spin -->
    <div class="a" style="left:1164px;top:4595px;width:549px;height:559px" data-speed="-0.06">
      <div class="plate" data-reveal="scale" data-delay="200" data-cursor="Taste">
        <div class="plate__spin">
          <img class="a" src="<?php echo turtle_pond_asset( 'plate.webp' ); ?>" alt="Sri Lankan rice cakes with curry on a white plate" style="left:4.54%;top:0;width:90.92%;height:119.14%">
        </div>
      </div>
    </div>

    <div class="dining-pager" data-reveal="up">
      <p class="a pager-count" style="left:1082px;top:5189.5px;color:#f5f1eacc" id="diningCount">01 / 04</p>
      <button class="a round-btn" type="button" id="diningPrev" aria-label="Previous dish" style="left:1166px;top:5173px;width:48px;height:48px;border:1px solid #efe8da80"><img src="<?php echo turtle_pond_asset( 'chev-1.svg' ); ?>" width="20" height="20" alt=""></button>
      <button class="a round-btn round-btn--light" type="button" id="diningNext" aria-label="Next dish" style="left:1226px;top:5173px;width:48px;height:48px;background:#fff;border:1px solid #a9bd93"><img src="<?php echo turtle_pond_asset( 'chev-2.svg' ); ?>" width="20" height="20" alt=""></button>
    </div>
  </section>
