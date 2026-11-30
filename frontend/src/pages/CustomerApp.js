export const customerHtml = String.raw`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>TASTY PARK – Good Food. Great Vibes.</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=DM+Sans:wght@400;500;700&display=swap" rel="stylesheet">
<style>
:root{--navy:#0f1f3d;--navy2:#172a52;--or:#ff7a1a;--ye:#ffc928;--cream:#fff8ec;--ink:#14213d;--mut:#5b6784}
*{box-sizing:border-box;margin:0}
html{scroll-behavior:smooth}
body{font-family:'DM Sans',system-ui,sans-serif;background:var(--cream);color:var(--ink);line-height:1.55;overflow-x:hidden}
h1,h2,h3,.logo{font-family:'Bricolage Grotesque','Arial Black',sans-serif;line-height:1.1}
img{max-width:100%;display:block}
a{color:inherit}
:focus-visible{outline:3px solid var(--ye);outline-offset:2px}
.wrap{max-width:1160px;margin:auto;padding:0 18px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 24px;border-radius:999px;border:2px solid var(--or);background:var(--or);color:#fff;font:700 1rem 'DM Sans',sans-serif;text-decoration:none;cursor:pointer;transition:transform .2s,background .2s}
.btn:hover{transform:translateY(-2px);background:#e8680a}
.btn.ghost{background:transparent;color:#fff;border-color:#fff}
.btn.ghost:hover{background:#fff;color:var(--navy)}
.btn.dark{background:var(--navy);border-color:var(--navy)}
.btn.sm{min-height:40px;padding:0 16px;font-size:.9rem}
header{position:sticky;top:0;z-index:50;background:var(--navy);color:#fff;box-shadow:0 4px 18px #0004}
.bar{display:flex;align-items:center;justify-content:space-between;height:64px}
.logo{font-size:1.5rem;font-weight:800;letter-spacing:.5px;text-decoration:none}
.logo span{color:var(--ye)}
nav{display:flex;gap:6px;align-items:center}
nav a,nav button.cartb{color:#fff;text-decoration:none;padding:9px 14px;border-radius:999px;font-weight:500;background:none;border:0;font-size:1rem;cursor:pointer;font-family:inherit}
nav a:hover{background:#ffffff1a}
nav a.on{background:var(--ye);color:var(--navy);font-weight:700}
.cartb{background:var(--or)!important;font-weight:700!important;display:flex;gap:6px;align-items:center}
.cartb b{background:#fff;color:var(--or);border-radius:999px;min-width:22px;height:22px;display:grid;place-items:center;font-size:.8rem}
.burger{display:none;background:none;border:0;color:#fff;font-size:1.7rem;cursor:pointer;min-width:44px;min-height:44px}
@media(max-width:760px){.burger{display:block}
nav{position:absolute;top:64px;left:0;right:0;background:var(--navy2);flex-direction:column;align-items:stretch;padding:12px 18px;display:none}
nav.open{display:flex}nav a,nav button.cartb{padding:13px 16px;justify-content:flex-start}}
.tbl-banner{background:var(--ye);color:var(--navy);text-align:center;padding:8px 14px;font-weight:800;font-size:.92rem;display:flex;justify-content:center;align-items:center;gap:10px;flex-wrap:wrap}
.tbl-banner select{padding:4px 10px;border-radius:99px;border:2px solid var(--navy);font-weight:700;background:#fff;color:var(--navy)}
.page{display:none}.page.show{display:block;animation:in .45s ease}
@keyframes in{from{opacity:0;transform:translateY(10px)}to{opacity:1}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}html{scroll-behavior:auto}}
.hero{background:var(--navy);color:#fff;position:relative;overflow:hidden}
.hero .wrap{display:grid;gap:30px;padding-top:44px;padding-bottom:56px;align-items:center}
@media(min-width:900px){.hero .wrap{grid-template-columns:1.05fr 1fr;padding-top:70px;padding-bottom:80px}}
.hero h1{font-size:clamp(2.6rem,8vw,5.2rem);font-weight:800}
.hero h1 em{font-style:normal;color:var(--ye);display:block}
.hero p{max-width:46ch;margin:18px 0 26px;color:#dbe3f5;font-size:1.08rem}
.hero .rate{display:inline-block;background:var(--ye);color:var(--navy);font-weight:700;border-radius:999px;padding:6px 16px;margin-bottom:18px}
.cta{display:flex;gap:12px;flex-wrap:wrap}
.herophoto{position:relative}
.herophoto img.main{width:100%;aspect-ratio:4/3.4;object-fit:cover;border-radius:46% 54% 40% 60%/50% 44% 56% 50%;border:6px solid var(--or)}
.herophoto img.sub{position:absolute;width:38%;aspect-ratio:1;object-fit:cover;border-radius:50%;border:5px solid var(--ye);left:-4%;bottom:-6%}
section.s{padding:64px 0}
.s h2{font-size:clamp(1.9rem,5vw,3rem);color:var(--navy);margin-bottom:8px}
.s .lead{color:var(--mut);margin-bottom:30px;max-width:56ch}
.dark{background:var(--navy);color:#fff}.dark h2{color:#fff}.dark .lead{color:#c3cde4}
.grid{display:grid;gap:20px;grid-template-columns:repeat(auto-fill,minmax(240px,1fr))}
.card{background:#fff;border-radius:24px;overflow:hidden;box-shadow:0 8px 24px #14213d14;display:flex;flex-direction:column;transition:transform .25s,box-shadow .25s}
.card:hover{transform:translateY(-5px);box-shadow:0 14px 30px #14213d26}
.ph{aspect-ratio:4/3;background:linear-gradient(135deg,var(--or),var(--ye));overflow:hidden;position:relative}
.ph img{width:100%;height:100%;object-fit:cover;transition:transform .5s}
.card:hover .ph img{transform:scale(1.06)}
.ph.fb::after{content:attr(data-n);position:absolute;inset:0;display:grid;place-items:center;text-align:center;padding:14px;font:800 1.3rem 'Bricolage Grotesque',sans-serif;color:var(--navy)}
.cb{padding:16px 18px 18px;display:flex;flex-direction:column;gap:6px;flex:1}
.cb h3{font-size:1.15rem;color:var(--navy)}
.tag{font-size:.8rem;color:var(--mut)}
.row{display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:10px}
.price{font:800 1.35rem 'Bricolage Grotesque',sans-serif;color:var(--or)}
.rev{display:grid;gap:20px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))}
.rv{background:var(--navy2);border-radius:24px;padding:26px;border-top:5px solid var(--ye)}
.stars{color:var(--ye);letter-spacing:3px;font-size:1.2rem}
.rv p{font-size:1.15rem;margin:12px 0}
.rv small{color:#aab6d3}
.score{display:flex;align-items:center;gap:16px;margin-bottom:26px;flex-wrap:wrap}
.score strong{font:800 3.4rem 'Bricolage Grotesque',sans-serif;color:var(--ye)}
.info{display:grid;gap:24px;grid-template-columns:repeat(auto-fit,minmax(290px,1fr))}
.box{background:#fff;border-radius:24px;padding:26px;box-shadow:0 8px 24px #14213d14}
.box h3{margin-bottom:12px;color:var(--navy)}
.hrs{list-style:none;padding:0}
.hrs li{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px dashed #d9d2c2}
.hrs li.today{font-weight:700;color:var(--or)}
.hrs li.closed span:last-child{color:#b3261e}
.map{display:grid;place-items:center;text-align:center;min-height:200px;border-radius:18px;margin-bottom:14px;background:repeating-linear-gradient(45deg,#fff1d6,#fff1d6 14px,#ffe7b8 14px,#ffe7b8 28px);padding:18px}
.tools{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:22px;align-items:center}
.search{flex:1 1 240px;min-height:48px;border-radius:999px;border:2px solid #e3dac6;padding:0 20px;font:inherit;background:#fff}
.chips{display:flex;gap:8px;overflow-x:auto;padding-bottom:6px;margin-bottom:22px}
.chip{flex:none;min-height:42px;padding:0 18px;border-radius:999px;border:2px solid var(--navy);background:#fff;color:var(--navy);font:700 .92rem 'DM Sans',sans-serif;cursor:pointer}
.chip.on{background:var(--navy);color:#fff}
.empty{padding:40px;text-align:center;color:var(--mut)}
.pghead{background:var(--navy);color:#fff;padding:40px 0}
.pghead h1{font-size:clamp(2.2rem,6vw,3.6rem)}
.pghead p{color:#c3cde4;margin-top:8px}
.ord{display:block;padding:40px 0 64px}
.demo{background:#fff3cd;border:2px dashed var(--or);border-radius:14px;padding:12px 16px;font-weight:700;color:#7a3e00;margin-bottom:16px}
.line{display:grid;grid-template-columns:56px 1fr auto;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid #eee3cc}
.line img{width:56px;height:56px;border-radius:14px;object-fit:cover;background:var(--ye)}
.qty{display:flex;align-items:center;gap:6px;margin-top:4px}
.qty button{width:36px;height:36px;border-radius:50%;border:2px solid var(--navy);background:#fff;font-weight:700;font-size:1.1rem;cursor:pointer}
.rm{background:none;border:0;color:#b3261e;cursor:pointer;font:600 .85rem 'DM Sans',sans-serif;min-height:36px}
.tot{display:flex;justify-content:space-between;font:800 1.5rem 'Bricolage Grotesque',sans-serif;padding:16px 0}
label{display:block;font-weight:700;margin:12px 0 6px}
input.f,select.f{width:100%;min-height:48px;border-radius:14px;border:2px solid #e3dac6;padding:0 14px;font:inherit;background:#fff}
.err{color:#b3261e;font-size:.88rem;min-height:1.2em}
.mini{display:grid;gap:20px;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));padding:4px}
.mini .card .cb{padding:14px 16px}.mini h3{font-size:1.05rem}
.done{text-align:center;padding:30px 10px}
.done .ok{width:74px;height:74px;border-radius:50%;background:var(--ye);color:var(--navy);display:grid;place-items:center;font-size:2.2rem;margin:0 auto 14px}
footer{background:var(--navy);color:#c3cde4;padding:44px 0 26px}
footer .cols{display:grid;gap:26px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}
footer h4{color:#fff;margin-bottom:10px}
footer a{display:block;text-decoration:none;padding:4px 0}
footer a:hover{color:var(--ye)}
.copy{border-top:1px solid #ffffff22;margin-top:26px;padding-top:16px;font-size:.85rem}
.toast{position:fixed;left:50%;bottom:22px;transform:translate(-50%,90px);background:var(--navy);color:#fff;padding:12px 22px;border-radius:999px;font-weight:700;transition:transform .3s;z-index:99;border:2px solid var(--ye)}
.toast.on{transform:translate(-50%,0)}
.tk{display:flex;gap:6px;margin:16px 0;flex-wrap:wrap}.tk span{flex:1;min-width:90px;text-align:center;font-size:.78rem;padding:8px 4px;border-radius:10px;background:#eee3cc;color:#5b6784;font-weight:700}.tk span.on{background:var(--ye);color:var(--navy)}.tk span.now{background:var(--or);color:#fff}
.sms{background:#fff3cd;border:2px dashed var(--or);border-radius:14px;padding:12px;margin:12px 0}.sms b{font:800 2rem monospace;letter-spacing:.3em;color:var(--navy)}
</style>
</head>
<body>
<header>
 <div class="wrap bar">
  <a class="logo" href="#home" data-go="home">TASTY <span>PARK</span></a>
  <button class="burger" id="burger" aria-label="Toggle menu" aria-expanded="false">☰</button>
  <nav id="nav" aria-label="Main">
   <a href="#home" data-go="home">Home</a>
   <a href="#menu" data-go="menu">Menu</a>
   <a href="#order" data-go="order">Order</a>
   <a href="#track" data-go="track">Track Order</a>
   <a href="#contact" data-go="contact">Contact</a>
   <button class="cartb" id="topCartBtn" data-go="order" aria-label="Cart">🛒 Cart <b id="cc">0</b></button>
  </nav>
 </div>
</header>

<div class="tbl-banner">
  <span>📱 QR Table Scanner Mode:</span>
  <select id="qrTable">
    <option value="">Online Home Delivery (No Table)</option>
    <option value="Table 1">Table 1 (Dine-In)</option>
    <option value="Table 2">Table 2 (Dine-In)</option>
    <option value="Table 3">Table 3 (Dine-In)</option>
    <option value="Table 4">Table 4 (Dine-In)</option>
    <option value="Table 5">Table 5 (Dine-In)</option>
    <option value="Table 6">Table 6 (Dine-In)</option>
    <option value="Table 7">Table 7 (Dine-In)</option>
    <option value="Table 8">Table 8 (Dine-In)</option>
  </select>
</div>

<main>
<div class="page" id="p-home">
 <section class="hero">
  <div class="wrap">
   <div>
    <span class="rate">★ 4.3/5 · 18 Google reviews</span>
    <h1>Good Food. <em>Great Vibes.</em></h1>
    <p>Welcome to TASTY PARK in Ulagalapadi. Crispy fried chicken, cheesy pizzas, loaded burgers, cool mojitos and thick milkshakes, served fresh in a relaxed, peaceful setting.</p>
    <div class="cta">
     <a class="btn" href="#order" data-go="order">Order Now</a>
     <a class="btn ghost" href="#menu" data-go="menu">Explore Menu</a>
    </div>
   </div>
   <div class="herophoto">
    <img class="main" id="h1i" alt="Freshly baked chicken pizza on a wooden table" loading="eager">
    <img class="sub" id="h2i" alt="Crispy fried chicken" loading="eager">
   </div>
  </div>
 </section>

 <section class="s">
  <div class="wrap">
   <h2>Featured favourites</h2>
   <p class="lead">The dishes our guests come back for.</p>
   <div class="grid" id="featured"></div>
   <p style="margin-top:26px"><a class="btn dark" href="#menu" data-go="menu">See full menu</a></p>
  </div>
 </section>

 <section class="s dark">
  <div class="wrap">
   <h2>What guests say</h2>
   <div class="score"><strong>4.3/5</strong><div><div class="stars" aria-hidden="true">★★★★☆</div><div>Overall Google Maps rating, based on 18 reviews</div></div></div>
   <div class="rev">
    <article class="rv"><div class="stars" aria-label="Positive review">★★★★★</div><p>“Food was really good! You should definitely try it once.”</p><small>Google Maps review</small></article>
    <article class="rv"><div class="stars" aria-label="Positive review">★★★★★</div><p>“Peaceful atmosphere, also tasty fried chicken overall good vibe.”</p><small>Google Maps review</small></article>
   </div>
   <p style="margin-top:26px"><a class="btn" href="https://maps.app.goo.gl/429RhCxYCXiu6VWn9" target="_blank" rel="noopener">Read Google Reviews</a></p>
  </div>
 </section>

 <section class="s" id="contact">
  <div class="wrap">
   <h2>Visit us</h2>
   <p class="lead">Open six days a week. Come hungry.</p>
   <div class="info">
    <div class="box"><h3>Opening hours</h3><ul class="hrs" id="hrs"></ul></div>
    <div class="box"><h3>Find us</h3>
     <div class="map"><div><strong>TASTY PARK</strong><br>Moongilthuraippattu, Ulagalapadi,<br>Tamil Nadu 605702, India</div></div>
     <p>📞 <a href="tel:+918667012442"><strong>+91 86670 12442</strong></a></p>
     <div class="cta" style="margin-top:14px">
      <a class="btn sm" href="tel:+918667012442">Call Now</a>
      <a class="btn sm dark" href="https://maps.app.goo.gl/429RhCxYCXiu6VWn9" target="_blank" rel="noopener">Get Directions</a>
      <a class="btn sm ghost" style="color:var(--navy);border-color:var(--navy)" href="https://maps.app.goo.gl/429RhCxYCXiu6VWn9" target="_blank" rel="noopener">Google Maps</a>
     </div>
    </div>
   </div>
  </div>
 </section>
</div>

<div class="page" id="p-menu">
 <div class="pghead"><div class="wrap"><h1>Our Menu</h1><p>Fresh, filling and fairly priced.</p></div></div>
 <section class="s"><div class="wrap">
  <div class="tools"><label class="sr" for="q" style="position:absolute;left:-9999px">Search menu</label><input class="search" id="q" type="search" placeholder="Search dishes, e.g. pizza, mojito…"></div>
  <div class="chips" id="chips" role="tablist" aria-label="Categories"></div>
  <div class="grid" id="menuGrid" aria-live="polite"></div>
 </div></section>
</div>

<div class="page" id="p-order">
 <div class="pghead"><div class="wrap"><h1>Order</h1><p>Add items to your cart and tap Cart at the top right to checkout.</p></div></div>
 <div class="wrap ord">
  <div>
   <h2 style="font-size:1.6rem;margin-bottom:16px">Add items</h2>
   <div class="mini" id="mini"></div>
  </div>
  <div class="box" id="cartBox" style="display:none;margin-top:32px"></div>
 </div>
</div>

<div class="page" id="p-track">
 <div class="pghead"><div class="wrap"><h1>Track your order</h1><p>Live status of orders placed on this demo.</p></div></div>
 <div class="wrap" style="padding-top:24px;padding-bottom:40px"><div class="box"><div style="display:flex;gap:8px"><input class="f" id="tid" placeholder="Order ID e.g. TP-1012" aria-label="Order ID"><button class="btn" id="tgo">Track</button></div><div id="tres"></div></div></div>
</div>
</main>

<footer>
 <div class="wrap">
  <div class="cols">
   <div><div class="logo" style="color:#fff;font-size:1.6rem">TASTY <span>PARK</span></div><p style="margin-top:8px">Good Food. Great Vibes.</p></div>
   <div><h4>Navigate</h4><a href="#home" data-go="home">Home</a><a href="#menu" data-go="menu">Menu</a><a href="#order" data-go="order">Order</a><a href="#contact" data-go="contact">Contact</a></div>
   <div><h4>Contact</h4><a href="tel:+918667012442">+91 86670 12442</a><p>Moongilthuraippattu, Ulagalapadi, Tamil Nadu 605702, India</p><p>Tue–Sun 12 PM – 10 PM · Mon closed</p></div>
  </div>
  <p class="copy">Website demo prepared for TASTY PARK.</p>
 </div>
</footer>
<div class="toast" id="toast" role="status"></div>

<script>
(function(){
'use strict';
var HERO='https://images.pexels.com/photos/4773767/pexels-photo-4773767.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop',HERO2='https://images.pexels.com/photos/2233370/pexels-photo-2233370.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop';
var FB={"Chicken":"https://images.pexels.com/photos/2233370/pexels-photo-2233370.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop","Pizza":"https://images.pexels.com/photos/4773767/pexels-photo-4773767.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop","Burgers & Sandwiches":"https://images.pexels.com/photos/33213590/pexels-photo-33213590.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop","Snacks":"https://images.pexels.com/photos/2235832/pexels-photo-2235832.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop","Beverages":"https://images.pexels.com/photos/370018/pexels-photo-370018.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop","Milkshakes":"https://images.pexels.com/photos/5946722/pexels-photo-5946722.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop","Ice Cream":"https://images.pexels.com/photos/1591242/pexels-photo-1591242.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop","Mojito":"https://images.pexels.com/photos/4051212/pexels-photo-4051212.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop"};
var CATS=['All','Chicken','Pizza','Burgers & Sandwiches','Snacks','Beverages','Milkshakes','Ice Cream','Mojito'];
var M=[
['Fried Chicken',149,'Chicken','https://images.pexels.com/photos/9061486/pexels-photo-9061486.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Malai Chicken Roll',60,'Chicken','https://images.pexels.com/photos/37964152/pexels-photo-37964152.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Malai Chicken Plate',110,'Chicken','https://images.pexels.com/photos/14994655/pexels-photo-14994655.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Popcorn Chicken',80,'Chicken','https://images.pexels.com/photos/14715949/pexels-photo-14715949.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Chicken Pizza',179,'Pizza','https://images.pexels.com/photos/4773767/pexels-photo-4773767.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Chicken Pizza Double Cheese',209,'Pizza','https://images.pexels.com/photos/4109073/pexels-photo-4109073.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Veg Pizza',169,'Pizza','https://images.pexels.com/photos/5640013/pexels-photo-5640013.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Veg Pizza Double Cheese',199,'Pizza','https://images.pexels.com/photos/20300404/pexels-photo-20300404.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Veg Burger',99,'Burgers & Sandwiches','https://images.pexels.com/photos/33213590/pexels-photo-33213590.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Chicken Burger',119,'Burgers & Sandwiches','https://images.pexels.com/photos/9975765/pexels-photo-9975765.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Double Patty Veg Burger',129,'Burgers & Sandwiches','https://images.pexels.com/photos/3219483/pexels-photo-3219483.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Double Patty Chicken Burger',149,'Burgers & Sandwiches','https://images.pexels.com/photos/9975765/pexels-photo-9975765.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Chicken Sandwich',60,'Burgers & Sandwiches','https://images.pexels.com/photos/10111129/pexels-photo-10111129.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Veg Sandwich',50,'Burgers & Sandwiches','https://images.pexels.com/photos/10111129/pexels-photo-10111129.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Chicken Cheese Sandwich',80,'Burgers & Sandwiches','https://images.pexels.com/photos/10111129/pexels-photo-10111129.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['French Fries',50,'Snacks','https://images.pexels.com/photos/2235832/pexels-photo-2235832.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Chicken Momos',70,'Snacks','https://images.pexels.com/photos/18803174/pexels-photo-18803174.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Bread Omelette',40,'Snacks',''],
['Tea',12,'Beverages','https://images.pexels.com/photos/370018/pexels-photo-370018.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Coffee',15,'Beverages','https://images.pexels.com/photos/2659387/pexels-photo-2659387.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Milk',15,'Beverages',''],
['Horlicks / Boost',20,'Beverages',''],
['Lemon Soda – Salt / Sweet',30,'Beverages','https://images.pexels.com/photos/4021983/pexels-photo-4021983.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Vanilla Milkshake',80,'Milkshakes','https://images.pexels.com/photos/5947034/pexels-photo-5947034.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Butterscotch Milkshake',80,'Milkshakes','https://images.pexels.com/photos/5946722/pexels-photo-5946722.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Strawberry Milkshake',80,'Milkshakes','https://images.pexels.com/photos/5947038/pexels-photo-5947038.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Chocolate Milkshake',80,'Milkshakes','https://images.pexels.com/photos/5946722/pexels-photo-5946722.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Vanilla Scoop',60,'Ice Cream','https://images.pexels.com/photos/1591242/pexels-photo-1591242.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Strawberry Scoop',60,'Ice Cream','https://images.pexels.com/photos/1591242/pexels-photo-1591242.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Butterscotch Scoop',60,'Ice Cream','https://images.pexels.com/photos/1591242/pexels-photo-1591242.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Black Currant Scoop',60,'Ice Cream','https://images.pexels.com/photos/1591242/pexels-photo-1591242.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Chocolate Scoop',60,'Ice Cream','https://images.pexels.com/photos/1591242/pexels-photo-1591242.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Mint Scoop',80,'Ice Cream','https://images.pexels.com/photos/1591242/pexels-photo-1591242.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Tender Coconut Scoop',90,'Ice Cream','https://images.pexels.com/photos/1591242/pexels-photo-1591242.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Watermelon Mojito',50,'Mojito','https://images.pexels.com/photos/4051212/pexels-photo-4051212.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Green Apple Mojito',50,'Mojito','https://images.pexels.com/photos/4021882/pexels-photo-4021882.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Blue Curacao Mojito',50,'Mojito','https://images.pexels.com/photos/30591638/pexels-photo-30591638.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Mint Mojito',50,'Mojito','https://images.pexels.com/photos/7259040/pexels-photo-7259040.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Rose Mojito',50,'Mojito','https://images.pexels.com/photos/1187766/pexels-photo-1187766.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Black Currant Mojito',50,'Mojito','https://images.pexels.com/photos/4021983/pexels-photo-4021983.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
['Peach Mojito',50,'Mojito','https://images.pexels.com/photos/5897295/pexels-photo-5897295.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop']
].map(function(a,i){return{id:i,name:a[0],price:a[1],cat:a[2],img:a[3]}});
var FEAT=[0,4,9,11,15,23,38,27];
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var rs=function(n){return '₹'+n};
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};

var selectedTable = '';
$('#qrTable').addEventListener('change', function(e){
  selectedTable = e.target.value;
  toast(selectedTable ? 'QR Scanned: ' + selectedTable + ' selected' : 'Switched to Home Delivery');
  renderCart();
});

function bindImg(img,item){
 var tries=0;
 img.addEventListener('error',function(){
  tries++;
  if(tries===1&&item){img.src=FB[item.cat]}
  else{img.style.display='none';var p=img.parentNode;p.classList.add('fb');p.setAttribute('data-n',item?item.name:'TASTY PARK')}
 });
}
[['h1i',HERO],['h2i',HERO2]].forEach(function(p){var im=document.getElementById(p[0]);im.addEventListener('error',function(){im.style.display='none'});im.src=p[1]});

var cart={};
try{cart=JSON.parse(LSB.getItem('tp_cart')||'{}')||{}}catch(e){cart={}}
function save(){try{LSB.setItem('tp_cart',JSON.stringify(cart))}catch(e){}}
function count(){return Object.keys(cart).reduce(function(s,k){return s+cart[k]},0)}
function total(){return Object.keys(cart).reduce(function(s,k){return s+cart[k]*M[k].price},0)}
var tt;function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},1600)}
function add(id){cart[id]=(cart[id]||0)+1;save();upd();toast('Added '+M[id].name)}
function setQ(id,d){cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];save();upd()}
function del(id){delete cart[id];save();upd()}

function card(m,mini){
 return '<article class="card"><div class="ph"><img alt="'+esc(m.name)+'" loading="lazy" data-id="'+m.id+'"></div><div class="cb"><h3>'+esc(m.name)+'</h3>'+(mini?'':'<span class="tag">'+esc(m.cat)+'</span>')+'<div class="row"><span class="price">'+rs(m.price)+'</span><button class="btn sm" data-add="'+m.id+'" aria-label="Add '+esc(m.name)+' to cart">Add to Cart</button></div></div></article>';
}
function fill(el,list,mini){
 el.innerHTML=list.map(function(m){return card(m,mini)}).join('');
 $$('img[data-id]',el).forEach(function(im){var m=M[im.getAttribute('data-id')];if(!m.img){im.style.display='none';im.parentNode.classList.add('fb');im.parentNode.setAttribute('data-n',m.name);return}bindImg(im,m);im.src=m.img});
}

var cat='All',qs='';
function renderMenu(){
 var l=M.filter(function(m){return (cat==='All'||m.cat===cat)&&m.name.toLowerCase().indexOf(qs)>-1});
 var g=$('#menuGrid');
 if(!l.length){g.innerHTML='<p class="empty">No dishes match “'+esc(qs)+'”. Try another word or category.</p>';return}
 fill(g,l);
}
$('#chips').innerHTML=CATS.map(function(c){return '<button class="chip'+(c==='All'?' on':'')+'" data-cat="'+esc(c)+'">'+esc(c)+'</button>'}).join('');
$('#chips').addEventListener('click',function(e){var b=e.target.closest('[data-cat]');if(!b)return;cat=b.getAttribute('data-cat');$$('.chip').forEach(function(c){c.classList.toggle('on',c===b)});renderMenu()});
$('#q').addEventListener('input',function(e){qs=e.target.value.trim().toLowerCase();renderMenu()});
document.addEventListener('click',function(e){var b=e.target.closest('[data-add]');if(b)add(+b.getAttribute('data-add'))});

var stage='cart',lastOrder=null;
function renderCart(){
 var box=$('#cartBox'),ids=Object.keys(cart);
 if(stage==='done'){
  box.innerHTML='<div class="done"><div class="ok">✓</div><h2 style="font-size:1.8rem;color:var(--navy)">Order Sent to Kitchen!</h2><p style="margin:10px 0">Thank you, '+esc(lastOrder.name)+'. '+(lastOrder.table ? '<b>'+esc(lastOrder.table)+'</b> order ' : 'Order ')+'<b>'+lastOrder.id+'</b> is now live on the Admin Dashboard.</p><div style="text-align:left;margin:16px 0">'+lastOrder.lines+'<div class="tot"><span>Total</span><span>'+rs(lastOrder.total)+'</span></div></div><button class="btn" id="again">Order More Items</button></div>';
  $('#again').onclick=function(){stage='cart';renderCart()};return;
 }
 var h = selectedTable 
   ? '<div class="demo" style="background:#d3f5de;border-color:#1f9d55;color:#0f3d1e">🍽 DINE-IN QR ORDER: <b>'+esc(selectedTable)+'</b> (No delivery fee!)</div>'
   : '<div class="demo">🏠 HOME DELIVERY MODE: Select a Table at the top bar if you scanned a QR code at the restaurant.</div>';
 h += '<h2 style="font-size:1.6rem">Your cart ('+count()+')</h2>';
 if(!ids.length)h+='<p class="empty">Your cart is empty. Add something tasty from the list.</p>';
 else{
  ids.forEach(function(k){var m=M[k];h+='<div class="line"><img alt="" data-id="'+k+'" src="'+(m.img||FB[m.cat])+'"><div><strong>'+esc(m.name)+'</strong><div class="tag">'+rs(m.price)+' each</div><div class="qty"><button data-q="'+k+'" data-d="-1">−</button><span>'+cart[k]+'</span><button data-q="'+k+'" data-d="1">+</button><button class="rm" data-rm="'+k+'">Remove</button></div></div><strong>'+rs(cart[k]*m.price)+'</strong></div>'});
  h+='<div class="tot"><span>Total</span><span>'+rs(total())+'</span></div>';
  h+='<form id="co" novalidate><label for="nm">Customer Name</label><input class="f" id="nm" autocomplete="off" maxlength="40" placeholder="Enter your name"><div class="err" id="e1"></div><label for="ph">Phone number (optional for table order)</label><input class="f" id="ph" inputmode="tel" autocomplete="off" maxlength="15" placeholder="9876543210"><div class="err" id="e2"></div>';
  if(!selectedTable){
    h+='<label for="ad">Delivery address</label><input class="f" id="ad" maxlength="120" autocomplete="off" placeholder="House no, street, village"><div class="err" id="e3"></div><label for="lm">Landmark (optional)</label><input class="f" id="lm" maxlength="60">';
  } else {
    h+='<label for="in">Kitchen Note / Spice Level (optional)</label><input class="f" id="in" maxlength="80" placeholder="e.g. Less spicy, extra mayo">';
  }
  h+='<label for="pm">Payment</label><select class="f" id="pm"><option value="COD">'+(selectedTable?'Pay at Counter / Table':'Cash on Delivery')+'</option><option value="Online">UPI / Online Paid</option></select><button class="btn" style="width:100%;margin-top:12px" type="submit">'+(selectedTable?'Send Order to Kitchen ('+esc(selectedTable)+')':'Place Delivery Order')+'</button></form>';
 }
 box.innerHTML=h;
 $$('img[data-id]',box).forEach(function(im){bindImg(im,M[im.getAttribute('data-id')])});
 var f=$('#co');if(f)f.addEventListener('submit',function(e){
  e.preventDefault();
  var n=$('#nm').value.trim(),p=$('#ph').value.replace(/[\s-]/g,'')||'9000000000',ok=true;
  $('#e1').textContent=n.length<2?(ok=false,'Enter your name.'):'';
  if(!selectedTable){
    $('#e2').textContent=!/^(\+91)?[6-9]\d{9}$/.test(p)?(ok=false,'Enter a valid 10-digit Indian mobile number.'):'';
    if($('#ad').value.trim().length<10){$('#e3').textContent='Enter your full delivery address.';ok=false}else $('#e3').textContent='';
  }
  if(!ok)return;
  lastOrder={name:n,table:selectedTable,total:total(),lines:Object.keys(cart).map(function(k){return '<div class="row" style="padding:4px 0"><span>'+cart[k]+' × '+esc(M[k].name)+'</span><span>'+rs(cart[k]*M[k].price)+'</span></div>'}).join('')};
  var now=Date.now(),sub=total(),dc=(!selectedTable && sub<500)?30:0,pm=$('#pm').value,its=Object.keys(cart).map(function(k){return{n:M[k].name,q:cart[k],p:M[k].price}});
  var oid=parent.TPBUS.addOrder({
    name:n,
    ph:p.replace(/^\+91/,''),
    src:selectedTable ? 'QR Scanner' : 'Website',
    type:selectedTable ? 'Table' : 'Delivery',
    tableNo:selectedTable || '',
    items:its,
    sub:sub,
    dc:dc,
    disc:0,
    total:sub+dc,
    pay:pm,
    ps:pm==='Online'?'Paid':'Pending',
    ref:pm==='Online'?'pay_demo'+now%1e6:'',
    st:'Pending',
    at:now,
    eta:'',
    staff:'',
    addr:selectedTable ? selectedTable : $('#ad').value.trim(),
    land:(!selectedTable && $('#lm')) ? $('#lm').value.trim() : '',
    ins:$('#in') ? $('#in').value.trim() : '',
    otp:'',otpExp:0,tries:0,otpOk:false,
    tl:[{t:now,s:'Pending',by:'Customer',n:selectedTable ? 'QR Table Order ('+selectedTable+')' : 'Order received'}],
    hist:[],ex:[],gpsAt:0,prog:0
  });
  if(!oid){alert('Could not reach the order system. Try again.');return}
  lastOrder.total=sub+dc;lastOrder.id=oid;lastOrder.lines+=dc?'<div class="row" style="padding:4px 0"><span>Delivery charge</span><span>'+rs(dc)+'</span></div>':'';try{LSB.setItem('tp_last',oid)}catch(x){}
  cart={};save();stage='done';upd();
 });
}
$('#cartBox').addEventListener('click',function(e){
 var q=e.target.closest('[data-q]'),r=e.target.closest('[data-rm]');
 if(q){var nm=$('#nm'),ph=$('#ph'),a=nm&&nm.value,b=ph&&ph.value;setQ(+q.getAttribute('data-q'),+q.getAttribute('data-d'));if($('#nm')){$('#nm').value=a;$('#ph').value=b}}
 if(r){del(+r.getAttribute('data-rm'))}
});
function upd(){$('#cc').textContent=count();renderCart()}

var D=[['Monday',0],['Tuesday',1],['Wednesday',1],['Thursday',1],['Friday',1],['Saturday',1],['Sunday',1]];
var td=(new Date().getDay()+6)%7;
$('#hrs').innerHTML=D.map(function(d,i){return '<li class="'+(i===td?'today ':'')+(d[1]?'':'closed')+'"><span>'+d[0]+(i===td?' (today)':'')+'</span><span>'+(d[1]?'12 PM – 10 PM':'Closed')+'</span></li>'}).join('');

function go(p){
 var sec=null;if(p==='contact'){sec='contact';p='home'}
 if(['home','menu','order','track'].indexOf(p)<0)p='home';
 $$('.page').forEach(function(x){x.classList.toggle('show',x.id==='p-'+p)});
 var act=sec||p;if(p==='track')setTimeout(renderTrack,0);$$('nav a').forEach(function(a){a.classList.toggle('on',a.getAttribute('data-go')===act)});
 $('#nav').classList.remove('open');$('#burger').setAttribute('aria-expanded','false');
 if(sec){var el=$('#contact');setTimeout(function(){el.scrollIntoView()},30)}else window.scrollTo(0,0);
 if(history.replaceState)try{history.replaceState(null,'','#'+act)}catch(e){}
}
document.addEventListener('click',function(e){var a=e.target.closest('[data-go]');if(!a)return;e.preventDefault();go(a.getAttribute('data-go'))});
$('#burger').onclick=function(){var o=$('#nav').classList.toggle('open');this.setAttribute('aria-expanded',o)};
$('#topCartBtn').onclick=function(){var cb=$('#cartBox');cb.style.display=cb.style.display==='none'?'block':'none';if(cb.style.display==='block')setTimeout(function(){cb.scrollIntoView({behavior:'smooth'})},50)};

var TS=['Order received','Confirmed','Preparing','Ready','Out for delivery','Delivered'],TI={Pending:0,Accepted:1,Preparing:2,Ready:3,'Out for Delivery':4,Delivered:5};
function renderTrack(){var inp=$('#tid');if(!inp||!$('#p-track').classList.contains('show'))return;if(!inp.value)inp.value=LSB.getItem('tp_last')||'';var id=inp.value.trim().toUpperCase(),r=$('#tres');if(!id){r.innerHTML='<p class="empty">Place an order, then track it here.</p>';return}
 var d;try{d=JSON.parse(LSB.getItem('tp_admin')||'null')}catch(e){}var o=d&&d.orders.filter(function(x){return x.id===id})[0];
 if(!o){r.innerHTML='<p class="empty">Order not found.</p>';return}
 var i=TI[o.st]||0,h='<h2 style="margin:14px 0 0;font-size:1.5rem">'+esc(o.id)+' · '+rs(o.total)+'</h2><div class="tk">'+TS.map(function(s,k){return'<span class="'+(k<i?'on':k===i?'now':'')+'">'+s+'</span>'}).join('')+'</div>';
 r.innerHTML=h}
$('#tgo').onclick=renderTrack;
window.addEventListener('tpsync',renderTrack);
fill($('#featured'),FEAT.map(function(i){return M[i]}));
fill($('#mini'),M,true);
renderMenu();upd();
go((location.hash||'#home').slice(1));
})();
</script>
</body>
</html>`;