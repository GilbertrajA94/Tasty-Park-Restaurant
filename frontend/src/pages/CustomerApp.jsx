import React, { useState, useEffect, useRef } from 'react';
import './customer.css';

const HERO = 'https://images.pexels.com/photos/4773767/pexels-photo-4773767.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop';
const HERO2 = 'https://images.pexels.com/photos/2233370/pexels-photo-2233370.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop';

const FB = {
  Chicken: 'https://images.pexels.com/photos/2233370/pexels-photo-2233370.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop',
  Pizza: 'https://images.pexels.com/photos/4773767/pexels-photo-4773767.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop',
  'Burgers & Sandwiches': 'https://images.pexels.com/photos/33213590/pexels-photo-33213590.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop',
  Snacks: 'https://images.pexels.com/photos/2235832/pexels-photo-2235832.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop',
  Beverages: 'https://images.pexels.com/photos/370018/pexels-photo-370018.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop',
  Milkshakes: 'https://images.pexels.com/photos/5946722/pexels-photo-5946722.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop',
  'Ice Cream': 'https://images.pexels.com/photos/1591242/pexels-photo-1591242.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop',
  Mojito: 'https://images.pexels.com/photos/4051212/pexels-photo-4051212.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop',
};

const CATS = ['All', 'Chicken', 'Pizza', 'Burgers & Sandwiches', 'Snacks', 'Beverages', 'Milkshakes', 'Ice Cream', 'Mojito'];

const RAW_MENU = [
  ['Fried Chicken', 149, 'Chicken', 'https://images.pexels.com/photos/9061486/pexels-photo-9061486.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Malai Chicken Roll', 60, 'Chicken', 'https://images.pexels.com/photos/37964152/pexels-photo-37964152.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Malai Chicken Plate', 110, 'Chicken', 'https://images.pexels.com/photos/14994655/pexels-photo-14994655.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Popcorn Chicken', 80, 'Chicken', 'https://images.pexels.com/photos/14715949/pexels-photo-14715949.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Chicken Pizza', 179, 'Pizza', 'https://images.pexels.com/photos/4773767/pexels-photo-4773767.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Chicken Pizza Double Cheese', 209, 'Pizza', 'https://images.pexels.com/photos/4109073/pexels-photo-4109073.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Veg Pizza', 169, 'Pizza', 'https://images.pexels.com/photos/5640013/pexels-photo-5640013.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Veg Pizza Double Cheese', 199, 'Pizza', 'https://images.pexels.com/photos/20300404/pexels-photo-20300404.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Veg Burger', 99, 'Burgers & Sandwiches', 'https://images.pexels.com/photos/33213590/pexels-photo-33213590.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Chicken Burger', 119, 'Burgers & Sandwiches', 'https://images.pexels.com/photos/9975765/pexels-photo-9975765.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Double Patty Veg Burger', 129, 'Burgers & Sandwiches', 'https://images.pexels.com/photos/3219483/pexels-photo-3219483.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Double Patty Chicken Burger', 149, 'Burgers & Sandwiches', 'https://images.pexels.com/photos/9975765/pexels-photo-9975765.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Chicken Sandwich', 60, 'Burgers & Sandwiches', 'https://images.pexels.com/photos/10111129/pexels-photo-10111129.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Veg Sandwich', 50, 'Burgers & Sandwiches', 'https://images.pexels.com/photos/10111129/pexels-photo-10111129.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Chicken Cheese Sandwich', 80, 'Burgers & Sandwiches', 'https://images.pexels.com/photos/10111129/pexels-photo-10111129.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['French Fries', 50, 'Snacks', 'https://images.pexels.com/photos/2235832/pexels-photo-2235832.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Chicken Momos', 70, 'Snacks', 'https://images.pexels.com/photos/18803174/pexels-photo-18803174.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Bread Omelette', 40, 'Snacks', ''],
  ['Tea', 12, 'Beverages', 'https://images.pexels.com/photos/370018/pexels-photo-370018.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Coffee', 15, 'Beverages', 'https://images.pexels.com/photos/2659387/pexels-photo-2659387.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Milk', 15, 'Beverages', ''],
  ['Horlicks / Boost', 20, 'Beverages', ''],
  ['Lemon Soda – Salt / Sweet', 30, 'Beverages', 'https://images.pexels.com/photos/4021983/pexels-photo-4021983.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Vanilla Milkshake', 80, 'Milkshakes', 'https://images.pexels.com/photos/5947034/pexels-photo-5947034.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Butterscotch Milkshake', 80, 'Milkshakes', 'https://images.pexels.com/photos/5946722/pexels-photo-5946722.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Strawberry Milkshake', 80, 'Milkshakes', 'https://images.pexels.com/photos/5947038/pexels-photo-5947038.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Chocolate Milkshake', 80, 'Milkshakes', 'https://images.pexels.com/photos/5946722/pexels-photo-5946722.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Vanilla Scoop', 60, 'Ice Cream', 'https://images.pexels.com/photos/1591242/pexels-photo-1591242.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Strawberry Scoop', 60, 'Ice Cream', 'https://images.pexels.com/photos/1591242/pexels-photo-1591242.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Butterscotch Scoop', 60, 'Ice Cream', 'https://images.pexels.com/photos/1591242/pexels-photo-1591242.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Black Currant Scoop', 60, 'Ice Cream', 'https://images.pexels.com/photos/1591242/pexels-photo-1591242.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Chocolate Scoop', 60, 'Ice Cream', 'https://images.pexels.com/photos/1591242/pexels-photo-1591242.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Mint Scoop', 80, 'Ice Cream', 'https://images.pexels.com/photos/1591242/pexels-photo-1591242.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Tender Coconut Scoop', 90, 'Ice Cream', 'https://images.pexels.com/photos/1591242/pexels-photo-1591242.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Watermelon Mojito', 50, 'Mojito', 'https://images.pexels.com/photos/4051212/pexels-photo-4051212.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Green Apple Mojito', 50, 'Mojito', 'https://images.pexels.com/photos/4021882/pexels-photo-4021882.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Blue Curacao Mojito', 50, 'Mojito', 'https://images.pexels.com/photos/30591638/pexels-photo-30591638.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Mint Mojito', 50, 'Mojito', 'https://images.pexels.com/photos/7259040/pexels-photo-7259040.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Rose Mojito', 50, 'Mojito', 'https://images.pexels.com/photos/1187766/pexels-photo-1187766.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Black Currant Mojito', 50, 'Mojito', 'https://images.pexels.com/photos/4021983/pexels-photo-4021983.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
  ['Peach Mojito', 50, 'Mojito', 'https://images.pexels.com/photos/5897295/pexels-photo-5897295.jpeg?auto=compress&cs=tinysrgb&w=700&h=525&fit=crop'],
];

const MENU = RAW_MENU.map((a, i) => ({ id: i, name: a[0], price: a[1], cat: a[2], img: a[3] }));
const FEAT = [0, 4, 9, 11, 15, 23, 38, 27];
const DAYS = [['Monday', 0], ['Tuesday', 1], ['Wednesday', 1], ['Thursday', 1], ['Friday', 1], ['Saturday', 1], ['Sunday', 1]];
const TRACK_STEPS = ['Order received', 'Confirmed', 'Preparing', 'Ready', 'Out for delivery', 'Delivered'];
const TRACK_INDEX = { Pending: 0, Accepted: 1, Preparing: 2, Ready: 3, 'Out for Delivery': 4, Delivered: 5 };

function DishCard({ item, mini, onAdd }) {
  const [imgSrc, setImgSrc] = useState(item.img || FB[item.cat] || '');
  const [failed, setFailed] = useState(!item.img && !FB[item.cat]);

  const handleErr = () => {
    if (imgSrc !== FB[item.cat] && FB[item.cat]) {
      setImgSrc(FB[item.cat]);
    } else {
      setFailed(true);
    }
  };

  return (
    <article className="card">
      <div className={`ph ${failed ? 'fb' : ''}`}>
        {!failed ? (
          <img src={imgSrc} alt={item.name} loading="lazy" onError={handleErr} />
        ) : (
          <span>{item.name}</span>
        )}
      </div>
      <div className="cb">
        <h3>{item.name}</h3>
        {!mini && <span className="tag">{item.cat}</span>}
        <div className="row">
          <span className="price">₹{item.price}</span>
          <button type="button" className="btn sm" onClick={() => onAdd(item.id)}>
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}

export default function CustomerApp() {
  const [page, setPage] = useState('home');
  const [navOpen, setNavOpen] = useState(false);
  const [selectedTable, setSelectedTable] = useState('');
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('tp_cart') || '{}') || {}; }
    catch { return {}; }
  });
  const [showCartBox, setShowCartBox] = useState(true);
  const [toastMsg, setToastMsg] = useState('');
  const toastTimer = useRef(null);
  const cartRef = useRef(null);

  // Menu filters
  const [cat, setCat] = useState('All');
  const [search, setSearch] = useState('');

  // Checkout state
  const [stage, setStage] = useState('cart');
  const [lastOrder, setLastOrder] = useState(null);
  const [form, setForm] = useState({ nm: '', ph: '', ad: '', lm: '', ins: '', pm: 'COD' });
  const [errors, setErrors] = useState({ e1: '', e2: '', e3: '' });

  // Track state
  const [trackId, setTrackId] = useState(() => localStorage.getItem('tp_last') || '');
  const [trackedOrder, setTrackedOrder] = useState(null);
  const [trackSearched, setTrackSearched] = useState(false);

  useEffect(() => {
    try { localStorage.setItem('tp_cart', JSON.stringify(cart)); } catch {}
  }, [cart]);

  const showToast = (msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(''), 1600);
  };

  const addToCart = (id) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    setShowCartBox(true);
    showToast('Added ' + MENU[id].name);
  };

  const updateQty = (id, delta) => {
    setCart((prev) => {
      const next = { ...prev, [id]: (prev[id] || 0) + delta };
      if (next[id] <= 0) delete next[id];
      return next;
    });
  };

  const removeItem = (id) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const cartCount = Object.values(cart).reduce((sum, q) => sum + q, 0);
  const cartTotal = Object.keys(cart).reduce((sum, k) => sum + cart[k] * MENU[k].price, 0);

  const navigate = (target) => {
    setNavOpen(false);
    if (target === 'contact') {
      setPage('home');
      setTimeout(() => {
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    } else {
      setPage(target);
      window.scrollTo(0, 0);
      if (target === 'track') handleTrack(trackId);
    }
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    const n = form.nm.trim();
    const p = form.ph.replace(/[\s-]/g, '') || '9000000000';
    let ok = true;
    const nextErr = { e1: '', e2: '', e3: '' };

    if (n.length < 2) {
      nextErr.e1 = 'Enter your name.';
      ok = false;
    }
    if (!selectedTable) {
      if (!/^(\+91)?[6-9]\d{9}$/.test(p)) {
        nextErr.e2 = 'Enter a valid 10-digit Indian mobile number.';
        ok = false;
      }
      if (form.ad.trim().length < 10) {
        nextErr.e3 = 'Enter your full delivery address.';
        ok = false;
      }
    }
    setErrors(nextErr);
    if (!ok) return;

    const now = Date.now();
    const sub = cartTotal;
    const dc = !selectedTable && sub < 500 ? 30 : 0;
    const itemsList = Object.keys(cart).map((k) => ({
      n: MENU[k].name,
      q: cart[k],
      p: MENU[k].price,
    }));

    const orderPayload = {
      name: n,
      ph: p.replace(/^\+91/, ''),
      src: selectedTable ? 'QR Scanner' : 'Website',
      type: selectedTable ? 'Table' : 'Delivery',
      tableNo: selectedTable || '',
      items: itemsList,
      sub,
      dc,
      disc: 0,
      total: sub + dc,
      pay: form.pm,
      ps: form.pm === 'Online' ? 'Paid' : 'Pending',
      ref: form.pm === 'Online' ? 'pay_demo' + (now % 1e6) : '',
      st: 'Pending',
      at: now,
      eta: '',
      staff: '',
      addr: selectedTable ? selectedTable : form.ad.trim(),
      land: !selectedTable ? form.lm.trim() : '',
      ins: selectedTable ? form.ins.trim() : '',
      otp: '',
      otpExp: 0,
      tries: 0,
      otpOk: false,
      tl: [{ t: now, s: 'Pending', by: 'Customer', n: selectedTable ? `QR Table Order (${selectedTable})` : 'Order received' }],
      hist: [],
      ex: [],
      gpsAt: 0,
      prog: 0,
    };

    let oid = 'TP-' + Math.floor(1000 + Math.random() * 9000);
    if (window.TPBUS && typeof window.TPBUS.addOrder === 'function') {
      const busId = window.TPBUS.addOrder(orderPayload);
      if (busId) oid = busId;
    } else if (window.parent && window.parent.TPBUS) {
      const busId = window.parent.TPBUS.addOrder(orderPayload);
      if (busId) oid = busId;
    }

    try { localStorage.setItem('tp_last', oid); } catch {}
    setTrackId(oid);
    setLastOrder({
      id: oid,
      name: n,
      table: selectedTable,
      items: itemsList,
      dc,
      total: sub + dc,
    });
    setCart({});
    setStage('done');
  };

  const handleTrack = (idToFind = trackId) => {
    const cleanId = (idToFind || '').trim().toUpperCase();
    setTrackSearched(true);
    if (!cleanId) {
      setTrackedOrder(null);
      return;
    }
    try {
      const d = JSON.parse(localStorage.getItem('tp_admin') || 'null');
      const found = d && d.orders ? d.orders.find((x) => x.id === cleanId) : null;
      setTrackedOrder(found || null);
    } catch {
      setTrackedOrder(null);
    }
  };

  const todayIdx = (new Date().getDay() + 6) % 7;
  const filteredMenu = MENU.filter(
    (m) => (cat === 'All' || m.cat === cat) && m.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="tp-cust">
      <header className="tp-header">
        <div className="wrap bar">
          <a className="logo" href="#home" onClick={(e) => { e.preventDefault(); navigate('home'); }}>
            TASTY <span>PARK</span>
          </a>
          <button
            type="button"
            className="burger"
            aria-label="Toggle menu"
            aria-expanded={navOpen}
            onClick={() => setNavOpen(!navOpen)}
          >
            ☰
          </button>
          <nav className={`tp-nav ${navOpen ? 'open' : ''}`} aria-label="Main">
            <a href="#home" className={page === 'home' ? 'on' : ''} onClick={(e) => { e.preventDefault(); navigate('home'); }}>Home</a>
            <a href="#menu" className={page === 'menu' ? 'on' : ''} onClick={(e) => { e.preventDefault(); navigate('menu'); }}>Menu</a>
            <a href="#order" className={page === 'order' ? 'on' : ''} onClick={(e) => { e.preventDefault(); navigate('order'); }}>Order</a>
            <a href="#track" className={page === 'track' ? 'on' : ''} onClick={(e) => { e.preventDefault(); navigate('track'); }}>Track Order</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); navigate('contact'); }}>Contact</a>
            <button
              type="button"
              className="cartb"
              onClick={() => {
                navigate('order');
                setShowCartBox(true);
                setTimeout(() => cartRef.current?.scrollIntoView({ behavior: 'smooth' }), 80);
              }}
            >
              🛒 Cart <b>{cartCount}</b>
            </button>
          </nav>
        </div>
      </header>

      <div className="tbl-banner">
        <span>📱 QR Table Scanner Mode:</span>
        <select
          value={selectedTable}
          onChange={(e) => {
            const val = e.target.value;
            setSelectedTable(val);
            showToast(val ? `QR Scanned: ${val} selected` : 'Switched to Home Delivery');
          }}
        >
          <option value="">Online Home Delivery (No Table)</option>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
            <option key={num} value={`Table ${num}`}>Table {num} (Dine-In)</option>
          ))}
        </select>
      </div>

      <main>
        {/* HOME PAGE */}
        {page === 'home' && (
          <div>
            <section className="hero">
              <div className="wrap">
                <div>
                  <span className="rate">★ 4.3/5 · 18 Google reviews</span>
                  <h1>Good Food. <em>Great Vibes.</em></h1>
                  <p>
                    Welcome to TASTY PARK in Ulagalapadi. Crispy fried chicken, cheesy pizzas, loaded burgers, cool mojitos and thick milkshakes, served fresh in a relaxed, peaceful setting.
                  </p>
                  <div className="cta">
                    <button type="button" className="btn" onClick={() => navigate('order')}>Order Now</button>
                    <button type="button" className="btn ghost" onClick={() => navigate('menu')}>Explore Menu</button>
                  </div>
                </div>
                <div className="herophoto">
                  <img className="main" src={HERO} alt="Freshly baked chicken pizza on a wooden table" />
                  <img className="sub" src={HERO2} alt="Crispy fried chicken" />
                </div>
              </div>
            </section>

            <section className="s">
              <div className="wrap">
                <h2>Featured favourites</h2>
                <p className="lead">The dishes our guests come back for.</p>
                <div className="grid">
                  {FEAT.map((id) => (
                    <DishCard key={id} item={MENU[id]} onAdd={addToCart} />
                  ))}
                </div>
                <p style={{ marginTop: 26 }}>
                  <button type="button" className="btn dark" onClick={() => navigate('menu')}>See full menu</button>
                </p>
              </div>
            </section>

            <section className="s dark">
              <div className="wrap">
                <h2>What guests say</h2>
                <div className="score">
                  <strong>4.3/5</strong>
                  <div>
                    <div className="stars" aria-hidden="true">★★★★☆</div>
                    <div>Overall Google Maps rating, based on 18 reviews</div>
                  </div>
                </div>
                <div className="rev">
                  <article className="rv">
                    <div className="stars">★★★★★</div>
                    <p>“Food was really good! You should definitely try it once.”</p>
                    <small>Google Maps review</small>
                  </article>
                  <article className="rv">
                    <div className="stars">★★★★★</div>
                    <p>“Peaceful atmosphere, also tasty fried chicken overall good vibe.”</p>
                    <small>Google Maps review</small>
                  </article>
                </div>
                <p style={{ marginTop: 26 }}>
                  <a className="btn" href="https://maps.app.goo.gl/429RhCxYCXiu6VWn9" target="_blank" rel="noopener noreferrer">
                    Read Google Reviews
                  </a>
                </p>
              </div>
            </section>

            <section className="s" id="contact">
              <div className="wrap">
                <h2>Visit us</h2>
                <p className="lead">Open six days a week. Come hungry.</p>
                <div className="info">
                  <div className="box">
                    <h3>Opening hours</h3>
                    <ul className="hrs">
                      {DAYS.map((d, i) => (
                        <li key={d[0]} className={`${i === todayIdx ? 'today ' : ''}${d[1] ? '' : 'closed'}`}>
                          <span>{d[0]}{i === todayIdx ? ' (today)' : ''}</span>
                          <span>{d[1] ? '12 PM – 10 PM' : 'Closed'}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="box">
                    <h3>Find us</h3>
                    <div className="map">
                      <div>
                        <strong>TASTY PARK</strong><br />
                        Moongilthuraippattu, Ulagalapadi,<br />
                        Tamil Nadu 605702, India
                      </div>
                    </div>
                    <p>📞 <a href="tel:+918667012442"><strong>+91 86670 12442</strong></a></p>
                    <div className="cta" style={{ marginTop: 14 }}>
                      <a className="btn sm" href="tel:+918667012442">Call Now</a>
                      <a className="btn sm dark" href="https://maps.app.goo.gl/429RhCxYCXiu6VWn9" target="_blank" rel="noopener noreferrer">Get Directions</a>
                      <a className="btn sm ghost" style={{ color: 'var(--navy)', borderColor: 'var(--navy)' }} href="https://maps.app.goo.gl/429RhCxYCXiu6VWn9" target="_blank" rel="noopener noreferrer">Google Maps</a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* MENU PAGE */}
        {page === 'menu' && (
          <div>
            <div className="pghead">
              <div className="wrap">
                <h1>Our Menu</h1>
                <p>Fresh, filling and fairly priced.</p>
              </div>
            </div>
            <section className="s">
              <div className="wrap">
                <div className="tools">
                  <input
                    className="search"
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search dishes, e.g. pizza, mojito…"
                  />
                </div>
                <div className="chips" role="tablist" aria-label="Categories">
                  {CATS.map((c) => (
                    <button
                      type="button"
                      key={c}
                      className={`chip ${cat === c ? 'on' : ''}`}
                      onClick={() => setCat(c)}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                {filteredMenu.length === 0 ? (
                  <p className="empty">No dishes match “{search}”. Try another word or category.</p>
                ) : (
                  <div className="grid">
                    {filteredMenu.map((m) => (
                      <DishCard key={m.id} item={m} onAdd={addToCart} />
                    ))}
                  </div>
                )}
              </div>
            </section>
          </div>
        )}

        {/* ORDER PAGE */}
        {page === 'order' && (
          <div>
            <div className="pghead">
              <div className="wrap">
                <h1>Order</h1>
                <p>Add items to your cart and checkout below.</p>
              </div>
            </div>
            <div className="wrap ord">
              <div>
                <h2 style={{ fontSize: '1.6rem', marginBottom: 16 }}>Add items</h2>
                <div className="mini">
                  {MENU.map((m) => (
                    <DishCard key={m.id} item={m} mini onAdd={addToCart} />
                  ))}
                </div>
              </div>

              {showCartBox && (
                <div className="box" ref={cartRef} style={{ marginTop: 32 }}>
                  {stage === 'done' && lastOrder ? (
                    <div className="done">
                      <div className="ok">✓</div>
                      <h2 style={{ fontSize: '1.8rem', color: 'var(--navy)' }}>Order Sent to Kitchen!</h2>
                      <p style={{ margin: '10px 0' }}>
                        Thank you, {lastOrder.name}. {lastOrder.table ? <b>{lastOrder.table} order </b> : 'Order '}
                        <b>{lastOrder.id}</b> is now live on the Admin Dashboard.
                      </p>
                      <div style={{ textAlign: 'left', margin: '16px 0' }}>
                        {lastOrder.items.map((it, idx) => (
                          <div className="row" key={idx} style={{ padding: '4px 0' }}>
                            <span>{it.q} × {it.n}</span>
                            <span>₹{it.q * it.p}</span>
                          </div>
                        ))}
                        {lastOrder.dc > 0 && (
                          <div className="row" style={{ padding: '4px 0' }}>
                            <span>Delivery charge</span>
                            <span>₹{lastOrder.dc}</span>
                          </div>
                        )}
                        <div className="tot">
                          <span>Total</span>
                          <span>₹{lastOrder.total}</span>
                        </div>
                      </div>
                      <button type="button" className="btn" onClick={() => setStage('cart')}>
                        Order More Items
                      </button>
                    </div>
                  ) : (
                    <>
                      {selectedTable ? (
                        <div className="demo" style={{ background: '#d3f5de', borderColor: '#1f9d55', color: '#0f3d1e' }}>
                          🍽 DINE-IN QR ORDER: <b>{selectedTable}</b> (No delivery fee!)
                        </div>
                      ) : (
                        <div className="demo">
                          🏠 HOME DELIVERY MODE: Select a Table at the top bar if you scanned a QR code at the restaurant.
                        </div>
                      )}

                      <h2 style={{ fontSize: '1.6rem' }}>Your cart ({cartCount})</h2>

                      {Object.keys(cart).length === 0 ? (
                        <p className="empty">Your cart is empty. Add something tasty from the list.</p>
                      ) : (
                        <>
                          {Object.keys(cart).map((k) => {
                            const m = MENU[k];
                            return (
                              <div className="line" key={k}>
                                <img src={m.img || FB[m.cat]} alt={m.name} />
                                <div>
                                  <strong>{m.name}</strong>
                                  <div className="tag">₹{m.price} each</div>
                                  <div className="qty">
                                    <button type="button" onClick={() => updateQty(k, -1)}>−</button>
                                    <span>{cart[k]}</span>
                                    <button type="button" onClick={() => updateQty(k, 1)}>+</button>
                                    <button type="button" className="rm" onClick={() => removeItem(k)}>
                                      Remove
                                    </button>
                                  </div>
                                </div>
                                <strong>₹{cart[k] * m.price}</strong>
                              </div>
                            );
                          })}

                          <div className="tot">
                            <span>Total</span>
                            <span>₹{cartTotal}</span>
                          </div>

                          <form onSubmit={handleCheckout} noValidate>
                            <label htmlFor="nm">Customer Name</label>
                            <input
                              className="f"
                              id="nm"
                              maxLength={40}
                              placeholder="Enter your name"
                              value={form.nm}
                              onChange={(e) => setForm({ ...form, nm: e.target.value })}
                            />
                            <div className="err">{errors.e1}</div>

                            <label htmlFor="ph">Phone number (optional for table order)</label>
                            <input
                              className="f"
                              id="ph"
                              inputMode="tel"
                              maxLength={15}
                              placeholder="9876543210"
                              value={form.ph}
                              onChange={(e) => setForm({ ...form, ph: e.target.value })}
                            />
                            <div className="err">{errors.e2}</div>

                            {!selectedTable ? (
                              <>
                                <label htmlFor="ad">Delivery address</label>
                                <input
                                  className="f"
                                  id="ad"
                                  maxLength={120}
                                  placeholder="House no, street, village"
                                  value={form.ad}
                                  onChange={(e) => setForm({ ...form, ad: e.target.value })}
                                />
                                <div className="err">{errors.e3}</div>

                                <label htmlFor="lm">Landmark (optional)</label>
                                <input
                                  className="f"
                                  id="lm"
                                  maxLength={60}
                                  value={form.lm}
                                  onChange={(e) => setForm({ ...form, lm: e.target.value })}
                                />
                              </>
                            ) : (
                              <>
                                <label htmlFor="ins">Kitchen Note / Spice Level (optional)</label>
                                <input
                                  className="f"
                                  id="ins"
                                  maxLength={80}
                                  placeholder="e.g. Less spicy, extra mayo"
                                  value={form.ins}
                                  onChange={(e) => setForm({ ...form, ins: e.target.value })}
                                />
                              </>
                            )}

                            <label htmlFor="pm">Payment</label>
                            <select
                              className="f"
                              id="pm"
                              value={form.pm}
                              onChange={(e) => setForm({ ...form, pm: e.target.value })}
                            >
                              <option value="COD">{selectedTable ? 'Pay at Counter / Table' : 'Cash on Delivery'}</option>
                              <option value="Online">UPI / Online Paid</option>
                            </select>

                            <button className="btn" style={{ width: '100%', marginTop: 12 }} type="submit">
                              {selectedTable ? `Send Order to Kitchen (${selectedTable})` : 'Place Delivery Order'}
                            </button>
                          </form>
                        </>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TRACK PAGE */}
        {page === 'track' && (
          <div>
            <div className="pghead">
              <div className="wrap">
                <h1>Track your order</h1>
                <p>Live status of orders placed on this demo.</p>
              </div>
            </div>
            <div className="wrap" style={{ paddingTop: 24, paddingBottom: 40 }}>
              <div className="box">
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    className="f"
                    value={trackId}
                    onChange={(e) => setTrackId(e.target.value)}
                    placeholder="Order ID e.g. TP-1012"
                    aria-label="Order ID"
                  />
                  <button type="button" className="btn" onClick={() => handleTrack(trackId)}>
                    Track
                  </button>
                </div>

                {trackSearched && !trackedOrder && (
                  <p className="empty">
                    {trackId.trim() ? 'Order not found.' : 'Place an order, then track it here.'}
                  </p>
                )}

                {trackedOrder && (
                  <div>
                    <h2 style={{ margin: '14px 0 0', fontSize: '1.5rem' }}>
                      {trackedOrder.id} · ₹{trackedOrder.total}
                    </h2>
                    <div className="tk">
                      {TRACK_STEPS.map((s, k) => {
                        const cur = TRACK_INDEX[trackedOrder.st] || 0;
                        return (
                          <span key={s} className={k < cur ? 'on' : k === cur ? 'now' : ''}>
                            {s}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="tp-footer">
        <div className="wrap">
          <div className="cols">
            <div>
              <div className="logo" style={{ color: '#fff', fontSize: '1.6rem' }}>
                TASTY <span>PARK</span>
              </div>
              <p style={{ marginTop: 8 }}>Good Food. Great Vibes.</p>
            </div>
            <div>
              <h4>Navigate</h4>
              <a href="#home" onClick={(e) => { e.preventDefault(); navigate('home'); }}>Home</a>
              <a href="#menu" onClick={(e) => { e.preventDefault(); navigate('menu'); }}>Menu</a>
              <a href="#order" onClick={(e) => { e.preventDefault(); navigate('order'); }}>Order</a>
              <a href="#contact" onClick={(e) => { e.preventDefault(); navigate('contact'); }}>Contact</a>
            </div>
            <div>
              <h4>Contact</h4>
              <a href="tel:+918667012442">+91 86670 12442</a>
              <p>Moongilthuraippattu, Ulagalapadi, Tamil Nadu 605702, India</p>
              <p>Tue–Sun 12 PM – 10 PM · Mon closed</p>
            </div>
          </div>
          <p className="copy">Website demo prepared for TASTY PARK.</p>
        </div>
      </footer>

      <div className={`toast ${toastMsg ? 'on' : ''}`} role="status">
        {toastMsg}
      </div>
    </div>
  );
}