export const deliveryHtml = String.raw`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>TASTY PARK Delivery</title>
<style>
:root{--n:#0f1f3d;--n2:#172a52;--o:#ff7a1a;--y:#ffc928;--c:#fff8ec;--ink:#14213d;--m:#5b6784;--g:#1f9d55;--r:#c62828}
*{box-sizing:border-box;margin:0}body{font:16px/1.45 system-ui,Segoe UI,Roboto,sans-serif;background:var(--c);color:var(--ink);min-height:100vh;padding-bottom:76px}
button,input{font:inherit}a{color:inherit}
.top{background:var(--n);color:#fff;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;position:sticky;top:0;z-index:10}
.top b{font-weight:800}.top b i{font-style:normal;color:var(--y)}.top small{display:block;color:#aab6d3;font-size:.75rem}
.btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:54px;border:0;border-radius:14px;background:var(--o);color:#fff;font-weight:800;font-size:1.05rem;cursor:pointer;margin-top:10px;text-decoration:none}
.btn.d{background:var(--n)}.btn.l{background:#fff;color:var(--n);border:2px solid var(--n)}.btn.g{background:var(--g)}.btn.x{background:var(--r)}.btn:disabled{opacity:.45}.btn.s{width:auto;min-height:40px;padding:0 14px;font-size:.9rem;margin:0}
.w{padding:14px}.demo{background:#fff3cd;border:2px dashed var(--o);border-radius:10px;padding:8px 10px;font-size:.8rem;color:#7a3e00;margin-bottom:12px}
.box{background:#fff;border-radius:16px;padding:14px;box-shadow:0 3px 12px #14213d14;margin-bottom:12px}
input.i{width:100%;min-height:52px;border:2px solid #e3dac6;border-radius:12px;padding:0 14px;margin:4px 0 10px;background:#fff}
label{font-weight:700;font-size:.85rem}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px}.cards div{background:#fff;border-radius:12px;padding:10px 6px;text-align:center;font-size:.7rem;color:var(--m);box-shadow:0 3px 10px #14213d12}
.cards b{display:block;font-size:1.5rem;color:var(--n)}.cards .hl{border-top:4px solid var(--o)}
.chips{display:flex;gap:8px;overflow-x:auto;padding-bottom:8px;margin-bottom:6px}.chips button{white-space:nowrap;border:2px solid var(--n);background:#fff;color:var(--n);border-radius:99px;min-height:40px;padding:0 14px;font-weight:700}.chips button.on{background:var(--n);color:#fff}
.oc{background:#fff;border-radius:16px;padding:14px;box-shadow:0 3px 12px #14213d14;margin-bottom:12px;border-left:6px solid var(--o);cursor:pointer}
.oc .r{display:flex;justify-content:space-between;gap:8px;align-items:center}.oc small,.sm{color:var(--m);font-size:.82rem}
.pill{display:inline-block;padding:3px 12px;border-radius:99px;font-size:.78rem;font-weight:800;background:#e8ecf5;white-space:nowrap}
.p-Assigned{background:#ffe0c2}.p-Accepted{background:#dbe9ff}.p-Ready\ for\ Pickup{background:#e1d7ff}.p-Picked\ Up,.p-Out\ for\ Delivery{background:#ffd98a}.p-Delivered{background:#d3f5de}.p-Cancelled{background:#fbd5d5}
.kv{display:flex;justify-content:space-between;gap:10px;padding:4px 0;border-bottom:1px solid #f1e8d4}.kv:last-child{border:0}
h2{font-size:1.05rem;margin-bottom:6px;color:var(--n)}
.err{background:#fbd5d5;color:#8a1c1c;border-radius:10px;padding:10px 12px;margin:8px 0;font-weight:700;font-size:.9rem}
.ok{color:var(--g);font-weight:800}.off{background:var(--r);color:#fff;text-align:center;padding:6px;font-size:.85rem;font-weight:700}
.toast{position:fixed;top:64px;left:12px;right:12px;background:var(--n);color:#fff;border:2px solid var(--y);border-radius:12px;padding:12px;z-index:50;font-weight:700}
nav{position:fixed;bottom:0;left:0;right:0;display:flex;background:#fff;box-shadow:0 -3px 14px #0002;z-index:10}nav button{flex:1;min-height:60px;border:0;background:none;font-weight:700;color:var(--m)}nav button.on{color:var(--o);border-top:4px solid var(--o)}
.done{text-align:center;padding:40px 14px}.done .t{width:96px;height:96px;border-radius:50%;background:var(--g);color:#fff;font-size:3rem;display:grid;place-items:center;margin:0 auto 14px}
.otp{font:800 1.8rem monospace;text-align:center;letter-spacing:.5em;width:100%;min-height:60px;border:3px solid var(--n);border-radius:12px;margin:8px 0}
.back{background:none;border:0;color:var(--o);font-weight:800;padding:8px 0}
</style></head><body>
<div id="off" class="off" hidden>No internet connection. Actions are blocked until you reconnect.</div>
<div id="app"></div>
<script>
(function(){'use strict';
var B=parent.TPBUS,$=function(s){return document.querySelector(s)},R=function(n){return '₹'+n};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var me=null,view='list',flt='All',oid=null,sig='',seen={},msg='',fails=0,lockT=0,gps={},lastGps=0,tm={};var DEMO_PW='demo123';
function rd(){try{return JSON.parse(B.get('tp_admin')||'null')}catch(e){return null}}
function hm(t){return t?new Date(t).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit'}):'—'}
function dt(t){return new Date(t).toLocaleString('en-IN',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})}
function toast(m,ms){var t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);try{navigator.vibrate&&navigator.vibrate(200)}catch(e){}setTimeout(function(){t.remove()},ms||3500)}
function hash(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h}
function ds(o){if(o.st==='Cancelled'||o.st==='Rejected')return'Cancelled';if(o.st==='Delivered')return'Delivered';if(o.st==='Out for Delivery')return'Out for Delivery';if(o.pk===o.staff)return'Picked Up';if(o.ack!==o.staff)return'Assigned';return o.st==='Ready'?'Ready for Pickup':'Accepted'}
function mine(d){return d.orders.filter(function(o){return o.staff===me.id&&o.type==='Delivery'})}
function note(d,o,m){d.notes.unshift({t:Date.now(),to:'+91 '+o.ph.slice(0,2)+'XXXXXX'+o.ph.slice(-2),id:o.id,msg:m,ch:'SMS + WhatsApp',s:'Simulated (not sent)'});d.notes=d.notes.slice(0,30)}
function mut(id,fn){if(!navigator.onLine){msg='No internet connection. Nothing was saved.';return null}
 try{var d=rd();if(!d){msg='Server not ready. Try again.';return null}var o=d.orders.filter(function(x){return x.id===id})[0];
  if(!o||o.staff!==me.id){msg='This order is no longer assigned to you.';return null}
  if(o.st==='Cancelled'||o.st==='Rejected'){msg='Order was cancelled by admin.';return null}
  var r=fn(o,d);B.set('tp_admin',JSON.stringify(d),window);return r===undefined?true:r}catch(e){msg=e===0?'':'Server error. Please try again.';return null}}
function nxt(o,d,s,n,by){o.st=s;o.tl.push({t:Date.now(),s:s,by:by||me.name,n:n||''});note(d,o,{'Out for Delivery':'Delivery started','Delivered':'Delivery completed'}[s]||s)}

function stopGps(id){if(gps[id]){if(gps[id].w!=null)navigator.geolocation.clearWatch(gps[id].w);clearInterval(gps[id].t);delete gps[id]}}
function startGps(id,real){stopGps(id);
 var push=function(f){var ok=mut(id,function(o){if(o.st!=='Out for Delivery')return false;o.live=true;f(o);o.gpsAt=Date.now()});if(ok){lastGps=Date.now();return true}return false};
 if(real){if(!navigator.geolocation){msg='GPS is not available on this device. Use simulated GPS for the demo.';return false}
  gps[id]={mode:'real',w:navigator.geolocation.watchPosition(function(p){if(!navigator.onLine)return;push(function(o){o.lat=p.coords.latitude;o.lng=p.coords.longitude;o.acc=p.coords.accuracy;o.prog=Math.min(.95,(o.prog||.05)+.02)})},function(e){msg=e.code===1?'Location permission denied. Allow location in the browser or use simulated GPS (demo).':e.code===2?'GPS unavailable. Move to an open area or use simulated GPS.':'GPS timed out. Retrying…';stopGps(id);draw()},{enableHighAccuracy:true,maximumAge:5000,timeout:15000})};return true}
 gps[id]={mode:'sim',t:setInterval(function(){if(!navigator.onLine)return;push(function(o){o.prog=Math.min(.95,(o.prog||.05)+.04);o.lat=null;o.lng=null;o.acc=null})},3000)};push(function(o){o.prog=o.prog||.05});return true}
function mapSvg(o){var h=hash(o.id),dx=80+h%440,dy=50+(h>>3)%240,p=o.prog||0,px=300+(dx-300)*p,py=170+(dy-170)*p;
 return '<svg viewBox="0 0 600 340" style="width:100%;background:#eaf2e2;border-radius:12px" role="img" aria-label="Simulated map"><rect y="160" width="600" height="20" fill="#fff"/><rect x="290" width="20" height="340" fill="#fff"/><text x="8" y="18" font-size="12" fill="#5b6784">SIMULATED MAP</text><text x="276" y="196" font-size="24">🏠</text><line x1="300" y1="170" x2="'+dx+'" y2="'+dy+'" stroke="#ff7a1a" stroke-dasharray="6 5" stroke-width="3"/><text x="'+(dx-10)+'" y="'+(dy+7)+'" font-size="24">📍</text>'+(o.st==='Out for Delivery'?'<circle cx="'+px+'" cy="'+py+'" r="10" fill="#0f1f3d" stroke="#ffc928" stroke-width="3"/><text x="'+(px+14)+'" y="'+(py+5)+'" font-size="13">You</text>':'')+'</svg>'}

function draw(){var a=$('#app');if(!me){login(a);return}var d=rd();if(!d){a.innerHTML='<div class="w">Connecting to TASTY PARK server…</div>';return}
 var st=d.staff.filter(function(s){return s.id===me.id})[0];if(!st||!st.active){me=null;msg='Your account was deactivated by admin.';return draw()}
 var h='<div class="top"><div><b>TASTY <i>PARK</i></b><small>🛵 '+esc(me.name)+' · '+me.id+'</small></div><button class="btn s l" id="lo">Logout</button></div><div class="w">'+(msg?'<div class="err">'+esc(msg)+'</div>':'');msg='';
 if(view==='done')h+=doneV();else if(view==='hist')h+=histV(d);else if(view==='det'&&oid)h+=detV(d);else h+=listV(d);
 a.innerHTML=h+'</div>'+(view==='det'||view==='done'?'':'<nav><button data-v="list" class="'+(view==='list'?'on':'')+'">📋 Orders</button><button data-v="hist" class="'+(view==='hist'?'on':'')+'">🕘 History</button></nav>');if(view==='det')tick()}
function login(a){a.innerHTML='<div class="top"><b>TASTY <i>PARK</i> · Delivery</b></div><div class="w"><div class="demo">DEMO MODE: simulated staff accounts. Use <b>9000000001</b> / <b>demo123</b> (Arun K). <b>9000000004</b> is an inactive account and cannot log in. Production uses hashed passwords and server sessions.</div>'+(msg?'<div class="err">'+esc(msg)+'</div>':'')+'<div class="box"><h2>Staff login</h2><label for="u">Mobile number or username</label><input class="i" id="u" inputmode="tel" autocomplete="username" value=""><label for="p">Password</label><input class="i" id="p" type="password" autocomplete="current-password"><button class="btn" id="li">Login</button><button class="btn l" id="qf">Fill demo account</button></div></div>';msg=''}
function listV(d){var l=mine(d).sort(function(a,b){return(b.hist.length?b.hist[b.hist.length-1].t:b.at)-(a.hist.length?a.hist[a.hist.length-1].t:a.at)}),td=new Date().toDateString();
 var c=function(f){return l.filter(f).length},S=function(s){return c(function(o){return ds(o)===s})};
 var F={All:function(){return 1},New:function(o){return ds(o)==='Assigned'},Accepted:function(o){return ds(o)==='Accepted'},'Ready for Pickup':function(o){return ds(o)==='Ready for Pickup'},'Out for Delivery':function(o){return ds(o)==='Out for Delivery'||ds(o)==='Picked Up'},Completed:function(o){return ds(o)==='Delivered'}};
 var h='<div class="demo">DEMO MODE · simulated data. Assign orders from the Admin tab.</div><div class="cards"><div class="hl"><b>'+S('Assigned')+'</b>New Assignments</div><div><b>'+S('Accepted')+'</b>Accepted</div><div><b>'+S('Ready for Pickup')+'</b>Ready for Pickup</div><div><b>'+(S('Picked Up')+S('Out for Delivery'))+'</b>Active Deliveries</div><div><b>'+c(function(o){return ds(o)==='Delivered'&&new Date(o.doneAt||o.at).toDateString()===td})+'</b>Completed Today</div></div><div class="chips">'+Object.keys(F).map(function(k){return'<button data-f="'+k+'" class="'+(k===flt?'on':'')+'">'+k+'</button>'}).join('')+'</div>';
 var sh=l.filter(F[flt]);if(!sh.length)h+='<div class="box" style="text-align:center;color:#5b6784">No orders here. Waiting for admin to assign deliveries.</div>';
 return h+sh.map(function(o){var s=ds(o),as=o.hist.filter(function(x){return x.s===me.id}).pop();return '<div class="oc" data-o="'+o.id+'"><div class="r"><b>'+o.id+'</b><span class="pill p-'+esc(s)+'">'+s+'</span></div><div><b>'+esc(o.name)+'</b> · <a href="tel:'+esc(o.ph)+'">'+esc(o.ph)+'</a></div><div class="sm">'+o.src+' · '+o.items.reduce(function(a,i){return a+i.q},0)+' items · <b>'+R(o.total)+'</b> · '+(o.pay==='COD'?'Cash on Delivery':'Online')+'</div><div class="sm">📍 '+esc(o.addr)+'</div><div class="sm">Assigned '+dt(as?as.t:o.at)+'</div></div>'}).join('')}
function detV(d){var o=d.orders.filter(function(x){return x.id===oid})[0];if(!o||o.staff!==me.id||o.st==='Cancelled'){view='list';msg=o&&o.st==='Cancelled'?'Order '+oid+' was cancelled by admin.':'Order '+oid+' was reassigned and is no longer yours.';stopGps(oid);return listV(d)}
 var s=ds(o),cod=o.pay==='COD',nav='https://www.google.com/maps/dir/?api=1&travelmode=driving&destination='+encodeURIComponent(o.addr),h='<button class="back" data-v="list">← Back to orders</button><div class="r" style="display:flex;justify-content:space-between"><h2>'+o.id+'</h2><span class="pill p-'+esc(s)+'">'+s+'</span></div>';
 h+='<div class="box"><h2>Customer</h2><div class="kv"><span>Name</span><b>'+esc(o.name)+'</b></div><div class="kv"><span>Mobile</span><a href="tel:'+esc(o.ph)+'"><b>📞 '+esc(o.ph)+'</b></a></div><div class="kv"><span>Address</span><b style="text-align:right">'+esc(o.addr)+'</b></div><div class="kv"><span>Landmark</span><b>'+esc(o.land||'—')+'</b></div><div class="kv"><span>Instructions</span><b>'+esc(o.ins||'None')+'</b></div></div>';
 h+='<div class="box"><h2>Order</h2>'+o.items.map(function(i){return'<div class="kv"><span>'+i.q+' × '+esc(i.n)+'</span><b>'+R(i.p*i.q)+'</b></div>'}).join('')+'<div class="kv"><span>Source</span><b>'+o.src+'</b></div><div class="kv"><span>Total</span><b>'+R(o.total)+'</b></div><div class="kv"><span>Payment</span><b>'+(cod?'Cash on Delivery':'Online')+' · '+(o.ps==='Paid'?'<span class="ok">Paid</span>':'<span style="color:#c62828">'+esc(o.ps)+'</span>')+'</b></div></div>';
 h+='<div class="box"><h2>Map</h2><div id="mapb">'+mapSvg(o)+'</div><div class="sm">Simulated map. Google Maps Platform is not configured; the pin position is illustrative, not the real location. Use Navigate for real directions.</div><a class="btn d" target="_blank" rel="noopener" href="'+nav+'">🧭 Navigate to Customer</a></div>';
 if(s==='Assigned')h+='<button class="btn" data-a="ack" id="ackb">✔ Accept Assignment</button>';
 if(s==='Accepted')h+='<div class="box">Waiting for the kitchen to mark this order Ready.</div>';
 if(s==='Ready for Pickup')h+='<button class="btn" data-a="pick">📦 Mark as Picked Up</button>';
 if(s==='Picked Up')h+='<div class="box"><label><input type="checkbox" id="real"> Use phone GPS (real). Unticked = simulated GPS for demo.</label></div><button class="btn g" data-a="start">🛵 Start Delivery</button>';
 if(s==='Out for Delivery'){h+='<div class="box"><h2>Live GPS</h2><div id="gpsl" class="sm"></div>'+(gps[o.id]?'':'<label class="sm"><input type="checkbox" id="real"> Use phone GPS (real)</label><button class="btn l" data-a="resume">Resume GPS tracking</button>')+'<div class="sm">Browser GPS can pause if this page is closed or the phone sleeps. Keep this page open during delivery.</div></div>';
  if(cod&&!o.cashAt)h+='<div class="box" style="border:3px solid #ff7a1a"><h2>💵 Collect '+R(o.total)+' cash</h2><button class="btn g" data-a="cash">Confirm Cash Collected</button></div>';
  if(cod&&o.cashAt)h+='<div class="box ok">Cash '+R(o.total)+' collected at '+hm(o.cashAt)+'</div>';
  if(!cod)h+='<div class="box ok">Already paid online. Do not collect money.</div>';
  h+='<div class="box"><h2>Customer OTP</h2><div class="sm">Ask the customer for their 4-digit delivery code. Attempts left: '+Math.max(0,3-(o.tries||0))+'</div><input class="otp" id="otp" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="••••"><button class="btn g" data-a="otp">✅ Confirm Delivery</button></div>'}
 if(o.hist.length)h+='<div class="box"><h2>Assignment history</h2>'+o.hist.map(function(x){var q=d.staff.filter(function(z){return z.id===x.s})[0];return'<div class="kv"><span>'+esc(q?q.name:x.s)+'</span><span class="sm">'+dt(x.t)+' · by '+esc(x.by)+'</span></div>'}).join('')+'</div>';
 return h}
function doneV(){var o=rd().orders.filter(function(x){return x.id===oid})[0]||{};return '<div class="done"><div class="t">✓</div><h2 style="font-size:1.6rem">Delivery completed</h2><p>'+esc(oid)+' · '+hm(o.doneAt)+'</p><p class="sm">Customer notified (simulated). GPS tracking stopped.</p><button class="btn" data-v="list">Back to orders</button></div>'}
function histV(d){var q=window.hd||'',l=mine(d).filter(function(o){return o.st==='Delivered'&&(!q||new Date(o.doneAt||o.at).toISOString().slice(0,10)===q)});
 return '<h2>Delivery history</h2><label for="hd">Filter by date</label><input class="i" type="date" id="hd" value="'+q+'">'+(l.length?l.map(function(o){return'<div class="box"><div class="kv"><b>'+o.id+'</b><span class="pill p-Delivered">Delivered</span></div><div class="kv"><span>Customer</span><b>'+esc(o.name)+'</b></div><div class="kv"><span>Date</span><b>'+new Date(o.doneAt||o.at).toLocaleDateString('en-IN')+'</b></div><div class="kv"><span>Completed at</span><b>'+hm(o.doneAt)+'</b></div><div class="kv"><span>Amount</span><b>'+R(o.total)+'</b></div><div class="kv"><span>Payment</span><b>'+(o.pay==='COD'?'Cash on Delivery':'Online')+'</b></div></div>'}).join(''):'<div class="box" style="text-align:center;color:#5b6784">No completed deliveries for this filter.</div>')}
function tick(){var o=oid&&(rd()||{orders:[]}).orders.filter(function(x){return x.id===oid})[0];if(!o||view!=='det')return;var g=$('#gpsl');
 if(g)g.innerHTML=o.gpsAt?'Last successful GPS update: <b>'+hm(o.gpsAt)+'</b> ('+Math.round((Date.now()-o.gpsAt)/1000)+'s ago)'+(o.acc?' · ±'+Math.round(o.acc)+' m':'')+(gps[o.id]?(gps[o.id].mode==='sim'?' · <b>SIMULATED</b>':' · live'):' · <b style="color:#c62828">not sending</b>'):'No GPS update yet';var m=$('#mapb');if(m)m.innerHTML=mapSvg(o)}

function act(a){var id=oid,ok;
 if(a==='ack')ok=mut(id,function(o,d){if(o.ack===o.staff)throw 0;o.ack=o.staff;o.tl.push({t:Date.now(),s:o.st,by:me.name,n:'Assignment accepted by '+me.name})});
 else if(a==='pick')ok=mut(id,function(o,d){if(o.st!=='Ready'||o.ack!==o.staff)throw 0;o.pk=o.staff;o.tl.push({t:Date.now(),s:o.st,by:me.name,n:'Picked up by '+me.name})});
 else if(a==='cash')ok=mut(id,function(o,d){if(o.cashAt)throw 0;o.cashAt=Date.now();o.ps='Paid';o.tl.push({t:o.cashAt,s:o.st,by:me.name,n:'Cash '+R(o.total)+' collected'})});
 else if(a==='start'||a==='resume'){var real=$('#real')&&$('#real').checked;
  if(a==='start'){ok=mut(id,function(o,d){if(o.pk!==o.staff||o.st!=='Ready')throw 0;nxt(o,d,'Out for Delivery','Started by '+me.name);o.otp=String(1000+(crypto.getRandomValues(new Uint32Array(1))[0]%9000));o.otpExp=Date.now()+30*6e4;o.tries=0;o.otpOk=false;o.gpsAt=Date.now();o.prog=.05;o.live=true})}else ok=true;
  if(ok)startGps(id,real)}
 else if(a==='otp'){var v=($('#otp').value||'').trim(),res;
  ok=mut(id,function(o,d){if(o.st==='Delivered')throw 0;if(o.pay==='COD'&&!o.cashAt){res='Confirm cash collection first.';return}
   if((o.tries||0)>=3){res='Too many wrong attempts. Order locked; contact admin.';return}
   if(Date.now()>o.otpExp){res='OTP expired. Ask admin to resend a new OTP.';return}
   if(!/^\d{4}$/.test(v)){res='Enter the 4-digit OTP.';return}
   if(v!==o.otp){o.tries=(o.tries||0)+1;res='Wrong OTP. '+(3-o.tries)+' attempt(s) left.';return}
   o.otpOk=true;o.tl.push({t:Date.now(),s:'OTP verified',by:me.name});nxt(o,d,'Delivered','OTP verified');o.doneAt=Date.now();o.live=false;if(o.pay==='COD')o.ps='Paid';
   var q=d.staff.filter(function(z){return z.id===me.id})[0];q.done++;if(!d.orders.some(function(x){return x.staff===me.id&&x.st==='Out for Delivery'&&x.id!==o.id}))q.avail='Available';res='ok'});
  if(ok&&res==='ok'){stopGps(id);view='done';return draw()}if(ok&&res)msg=res}
 if(!ok&&!msg)msg='That action is no longer valid (already done or status changed).';draw()}

document.addEventListener('click',function(e){var t=e.target.closest('button,.oc');if(!t)return;
 if(t.id==='li'){if(Date.now()<lockT){msg='Too many attempts. Wait a few seconds.';return draw()}var u=$('#u').value.trim().toLowerCase(),p=$('#p').value,d=rd();if(!d){msg='Server not ready.';return draw()}
  var s=d.staff.filter(function(x){return x.mob===u||x.id.toLowerCase()===u||x.name.toLowerCase()===u})[0];
  if(!s||p!==DEMO_PW){if(++fails>=5){lockT=Date.now()+30000;fails=0}msg='Invalid mobile/username or password.';return draw()}
  if(!s.active){msg='This account is inactive. Contact the restaurant admin.';return draw()}
  fails=0;me={id:s.id,name:s.name};view='list';(rd().orders||[]).forEach(function(o){var m=o.staff===me.id&&o.type==='Delivery';seen[o.id]=m?ds(o):undefined;seen['_m'+o.id]=m});draw()}
 else if(t.id==='qf'){$('#u').value='9000000001';$('#p').value=DEMO_PW}
 else if(t.id==='lo'){Object.keys(gps).forEach(stopGps);me=null;view='list';draw()}
 else if(t.dataset.v){view=t.dataset.v;draw()}
 else if(t.dataset.f){flt=t.dataset.f;draw()}
 else if(t.dataset.o){oid=t.dataset.o;view='det';draw()}
 else if(t.dataset.a){t.disabled=true;act(t.dataset.a)}});
document.addEventListener('change',function(e){if(e.target.id==='hd'){window.hd=e.target.value;draw()}});
document.addEventListener('keydown',function(e){if(e.key==='Enter'&&(e.target.id==='p'||e.target.id==='u'))$('#li').click()});
window.addEventListener('online',function(){$('#off').hidden=true});window.addEventListener('offline',function(){$('#off').hidden=false});

function sync(){if(!me)return;var d=rd();if(!d)return;
 d.orders.forEach(function(o){var s=ds(o),mineNow=o.staff===me.id&&o.type==='Delivery',was=seen[o.id];
  if(mineNow&&was===undefined)toast('🔔 New delivery assigned: '+o.id+' · '+o.addr);
  else if(mineNow&&s==='Cancelled'&&was!=='Cancelled'){toast('⚠️ '+o.id+' was cancelled by admin');stopGps(o.id)}
  else if(!mineNow&&was&&seen['_m'+o.id]){toast('⚠️ '+o.id+' was reassigned to someone else');stopGps(o.id)}
  seen[o.id]=mineNow?s:undefined;seen['_m'+o.id]=mineNow});
 Object.keys(gps).forEach(function(id){var o=d.orders.filter(function(x){return x.id===id})[0];if(!o||o.st!=='Out for Delivery'||o.staff!==me.id)stopGps(id)});
 var st=d.staff.filter(function(s){return s.id===me.id})[0],n=mine(d).map(function(o){return[o.id,o.st,o.staff,o.ack,o.pk,o.ps,o.cashAt,o.tries,o.otpOk].join()}).join('|')+(st&&st.active);
 if(n!==sig){sig=n;var a=document.activeElement;if(!(a&&a.id==='otp'))draw()}else tick()}
window.addEventListener('tpsync',sync);setInterval(sync,2000);draw();
})();
</script></body></html>`;




