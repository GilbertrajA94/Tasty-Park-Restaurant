import React, { useState, useEffect, useRef } from 'react';
import { customerHtml } from './pages/CustomerApp';
import { adminHtml } from './pages/AdminApp';
import { deliveryHtml } from './pages/DeliveryApp';
import './App.css';

const SHIM = `<script>var LSB=(function(){var B=parent.TPBUS;return{getItem:function(k){return B.get(k)},setItem:function(k,v){B.set(k,v,window)},removeItem:function(k){B.del(k,window)}}})();</script>`;

function injectShim(rawHtml) {
  return rawHtml.replace('<head>', '<head>' + SHIM);
}

export default function App() {
  const [mode, setMode] = useState('cust');
  const [showGuide, setShowGuide] = useState(false);

  const custRef = useRef(null);
  const admRef = useRef(null);
  const delRef = useRef(null);
  const dbRef = useRef({});

  const loadFrames = () => {
    if (custRef.current) custRef.current.srcdoc = injectShim(customerHtml);
    if (admRef.current) admRef.current.srcdoc = injectShim(adminHtml);
    if (delRef.current) delRef.current.srcdoc = injectShim(deliveryHtml);
  };

  useEffect(() => {
    ['tp_admin', 'tp_cart', 'tp_last'].forEach((k) => {
      try {
        const v = localStorage.getItem(k);
        if (v !== null) dbRef.current[k] = v;
      } catch (e) {}
    });

    const ping = (src, k) => {
      [custRef.current, admRef.current, delRef.current].forEach((f) => {
        try {
          if (f && f.contentWindow && f.contentWindow !== src) {
            f.contentWindow.dispatchEvent(new CustomEvent('tpsync', { detail: k }));
          }
        } catch (e) {}
      });
    };

    window.TPBUS = {
      get: (k) => (k in dbRef.current ? dbRef.current[k] : null),
      set: (k, v, src) => {
        dbRef.current[k] = String(v);
        try {
          localStorage.setItem(k, dbRef.current[k]);
        } catch (e) {}
        ping(src, k);
      },
      del: (k, src) => {
        delete dbRef.current[k];
        try {
          localStorage.removeItem(k);
        } catch (e) {}
        ping(src, k);
      },
      addOrder: (o) => {
        try {
          return admRef.current?.contentWindow?.TPAdmin?.add(o) ?? null;
        } catch (e) {
          return null;
        }
      },
    };

    loadFrames();
  }, []);

  const handleReset = () => {
    if (!window.confirm('Reset all demo data (orders, cart, staff)?')) return;
    dbRef.current = {};
    ['tp_admin', 'tp_cart', 'tp_last'].forEach((k) => {
      try {
        localStorage.removeItem(k);
      } catch (e) {}
    });
    loadFrames();
  };

  return (
    <div className="demo-shell">
      <header className="demo-header">
        <div className="lg">
          TASTY <b>PARK</b> · Demo
        </div>
        <div className="tabs">
          <button className={mode === 'cust' ? 'on' : ''} onClick={() => setMode('cust')}>
            🍔 Customer Website
          </button>
          <button className={mode === 'adm' ? 'on' : ''} onClick={() => setMode('adm')}>
            🛠 Admin Dashboard
          </button>
          <button className={mode === 'del' ? 'on' : ''} onClick={() => setMode('del')}>
            🛵 Delivery App
          </button>
          <button id="allb" className={mode === 'all' ? 'on' : ''} onClick={() => setMode('all')}>
            ⊞ All 3 side by side
          </button>
        </div>
        <div className="act">
          <button onClick={() => setShowGuide(true)}>▶ Demo guide</button>{' '}
          <button onClick={handleReset}>↺ Reset</button>
        </div>
      </header>

      <main id="stage" data-m={mode}>
        <div className="pane" id="p-cust">
          <iframe ref={custRef} id="f-cust" title="Customer website" />
        </div>
        <div className="pane" id="p-adm">
          <iframe ref={admRef} id="f-adm" title="Admin dashboard" />
        </div>
        <div className="pane" id="p-del">
          <iframe ref={delRef} id="f-del" title="Delivery staff app" allow="geolocation" />
        </div>
      </main>

      <div className={`ov ${showGuide ? 'on' : ''}`}>
        <div className="md">
          <h2>End-to-end demo</h2>
          <ol>
            <li>
              <b>Customer:</b> Order tab, add items, enter name, phone (e.g. 9876543210), address,
              choose Cash on Delivery, place order.
            </li>
            <li>
              <b>Admin:</b> Orders, open the new order, Accept, Mark preparing, Mark ready, then{' '}
              <b>Assign staff</b> to <b>Arun K</b>.
            </li>
            <li>
              <b>Delivery app:</b> log in <b>9000000001</b> / <b>demo123</b>. You get an assignment
              alert. Open the order, <b>Accept Assignment</b>, <b>Navigate</b> (opens Google Maps),{' '}
              <b>Mark as Picked Up</b>.
            </li>
            <li>
              <b>Start Delivery</b> (simulated GPS by default). Watch the Admin{' '}
              <i>Live Deliveries</i> map and the customer <i>Track Order</i> page update.
            </li>
            <li>
              Customer Track page shows the demo OTP (simulated SMS). In the delivery app,{' '}
              <b>Confirm Cash Collected</b> (COD), enter the OTP, <b>Confirm Delivery</b>.
            </li>
            <li>
              Order shows Delivered in Admin and Customer pages; the delivery app History lists it.
            </li>
          </ol>
          <p style={{ fontSize: '.85rem', color: '#5b6784', marginTop: '10px' }}>
            Tip: use “All 3 side by side” on a wide screen to see every change live. All data is
            simulated and lives only in this browser.
          </p>
          <button onClick={() => setShowGuide(false)}>Got it</button>
        </div>
      </div>
    </div>
  );
}