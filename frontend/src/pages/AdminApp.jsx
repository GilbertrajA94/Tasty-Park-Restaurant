export const adminHtml = String.raw`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>TASTY PARK Admin (Demo)</title>
<style>
:root{--n:#0f1f3d;--n2:#172a52;--o:#ff7a1a;--y:#ffc928;--c:#fff8ec;--ink:#14213d;--m:#5b6784;--g:#1f9d55;--r:#c62828}
*{box-sizing:border-box;margin:0}body{font:15px/1.5 system-ui,Segoe UI,Roboto,sans-serif;background:var(--c);color:var(--ink);overflow-x:hidden}
button,input,select,textarea{font:inherit}
#app{display:grid;grid-template-columns:240px 1fr;min-height:100vh}
aside{background:var(--n);color:#fff;padding:14px 10px;position:sticky;top:0;height:100vh;overflow:auto}
.logo{font:800 1.3rem system-ui;padding:6px 10px 14px}.logo b{color:var(--y)}.logo small{display:block;font:400 .72rem system-ui;color:#aab6d3}
aside button{display:block;width:100%;text-align:left;background:none;border:0;color:#dbe3f5;padding:11px 12px;border-radius:10px;cursor:pointer;min-height:44px}
aside button:hover{background:#ffffff18}aside button.on{background:var(--y);color:var(--n);font-weight:700}
.top{display:flex;gap:12px;align-items:center;justify-content:space-between;background:#fff;padding:10px 18px;position:sticky;top:0;z-index:20;box-shadow:0 2px 10px #0001;flex-wrap:wrap}
.top h1{font-size:1.25rem}.tr{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
main{padding:18px}.demo{background:#fff3cd;border:2px dashed var(--o);border-radius:10px;padding:8px 12px;font-size:.85rem;color:#7a3e00;margin-bottom:14px}
.menu{display:none;background:var(--n);color:#fff;border:0;border-radius:8px;min-width:44px;min-height:44px;font-size:1.3rem}
@media(max-width:860px){#app{grid-template-columns:1fr}aside{position:fixed;left:-250px;width:240px;z-index:40;transition:left .25s}aside.open{left:0}.menu{display:block}}
.cards{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));margin-bottom:16px}
.card,.box{background:#fff;border-radius:16px;padding:14px;box-shadow:0 4px 14px #14213d14}
.card small{color:var(--m)}.card b{display:block;font-size:1.7rem;color:var(--n)}.card.hl{border-top:4px solid var(--o)}
.grid2{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));margin-bottom:16px}
.tgrid{display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(280px,1fr))}
.tcard{background:#fff;border-radius:16px;padding:16px;box-shadow:0 4px 14px #14213d14;border-top:6px solid var(--o);display:flex;flex-direction:column;gap:8px}
.tcard.free{border-top-color:#ccc;opacity:.75}
.tcard-head{display:flex;justify-content:space-between;align-items:center}
.tcard-head h3{font-size:1.2rem;color:var(--n)}
.titems{list-style:none;padding:8px 0;border-top:1px dashed #e3dac6;border-bottom:1px dashed #e3dac6;margin:4px 0}
.titems li{display:flex;justify-content:space-between;padding:3px 0;font-size:.92rem}
h2{font-size:1.05rem;margin-bottom:10px;color:var(--n)}
.bars{display:flex;align-items:flex-end;gap:8px;height:140px}.bars div{flex:1;text-align:center;font-size:.7rem;display:flex;flex-direction:column;justify-content:flex-end;height:100%}
.bars i{display:block;background:linear-gradient(var(--o),var(--y));border-radius:6px 6px 0 0;min-height:3px}
.donut{width:130px;height:130px;border-radius:50%;margin:auto}.donut+p{text-align:center;font-size:.85rem;margin-top:8px}
.hb{display:grid;grid-template-columns:110px 1fr 28px;gap:8px;align-items:center;font-size:.85rem;margin:5px 0}.hb i{display:block;height:10px;border-radius:6px;background:var(--o)}
.tw{overflow-x:auto}table{border-collapse:collapse;width:100%;min-width:760px;font-size:.88rem}
th{background:var(--n);color:#fff;text-align:left;padding:9px;white-space:nowrap}td{padding:9px;border-bottom:1px solid #eee3cc;vertical-align:top}
.tag{display:inline-block;padding:2px 10px;border-radius:99px;font-size:.75rem;font-weight:700;background:#e8ecf5;white-space:nowrap}
.s-Pending{background:#fff0c2}.s-Accepted,.s-Preparing{background:#dbe9ff}.s-Ready{background:#e1d7ff}.s-Out\ for\ Delivery{background:#ffe0c2}.s-Delivered,.s-Paid{background:#d3f5de}.s-Rejected,.s-Cancelled,.s-Failed{background:#fbd5d5}.s-Refund\ initiated,.s-Refunded{background:#eee}
.btn{background:var(--o);color:#fff;border:0;border-radius:99px;padding:0 16px;min-height:40px;cursor:pointer;font-weight:700}.btn.d{background:var(--n)}.btn.x{background:var(--r)}.btn.g{background:var(--g)}.btn.l{background:#fff;color:var(--n);border:2px solid var(--n)}.btn.s{min-height:34px;padding:0 12px;font-size:.82rem}.btn:disabled{opacity:.4;cursor:not-allowed}
.f{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}.f input,.f select,input.i,select.i,textarea.i{min-height:40px;border:2px solid #e3dac6;border-radius:10px;padding:0 10px;background:#fff;max-width:100%}textarea.i{padding:8px;width:100%;min-height:60px}input.i,select.i{width:100%}
label{display:block;font-weight:700;font-size:.85rem;margin:8px 0 3px}
.ov{position:fixed;inset:0;background:#0009;z-index:60;display:grid;place-items:center;padding:12px}.md{background:#fff;border-radius:18px;padding:18px;max-width:760px;width:100%;max-height:92vh;overflow:auto}
.tl{list-style:none;padding:0;border-left:3px solid var(--y);margin-left:6px}.tl li{padding:2px 0 8px 12px;font-size:.85rem}
.toast{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:var(--n);color:#fff;padding:10px 20px;border-radius:99px;border:2px solid var(--y);z-index:99}
.warn{background:#fff3cd;border-radius:8px;padding:6px 10px;font-size:.82rem;color:#7a3e00;margin-top:6px}.ok{color:var(--g);font-weight:700}.bad{color:var(--r);font-weight:700}
.row{display:flex;justify-content:space-between;gap:8px}.kv{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:4px 16px}
.pop{position:absolute;right:0;top:46px;background:#fff;border-radius:12px;box-shadow:0 8px 30px #0003;width:320px;max-width:90vw;padding:10px;max-height:60vh;overflow:auto;font-size:.82rem}
.mi{display:grid;grid-template-columns:1fr auto auto;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid #eee3cc}
</style></head><body>
<div id="app">
<aside id="sb"><div class="logo">TASTY <b>PARK</b><small>Admin · Good Food. Great Vibes.</small></div><nav id="nav"></nav></aside>
<div>
 <div class="top"><div class="tr"><button class="menu" id="mb" aria-label="Menu">☰</button><h1 id="ttl"></h1></div>
  <div class="tr" style="position:relative"><label for="role" style="margin:0">Role</label>
   <select id="role" class="i" style="width:auto"><option>Owner</option><option>Admin</option><option>Order Staff</option><option>Delivery Manager</option></select>
   <button class="btn l s" id="bell" aria-label="Notifications">🔔 <span id="bc">0</span></button><div id="pop" class="pop" hidden></div>
   <span class="tag" style="background:var(--y)">👤 <span id="who"></span></span></div></div>
 <main id="v"></main></div></div>
<div id="mo"></div>
<script>
(function(){'use strict';
var $=function(s){return document.querySelector(s)},esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})},R=function(n){return '₹'+n};
var NOW=Date.now(),H=36e5,D=24*H;
var MENU="Fried Chicken:149,Malai Chicken Roll:60,Malai Chicken Plate:110,Popcorn Chicken:80,Chicken Pizza:179,Chicken Pizza Double Cheese:209,Veg Pizza:169,Veg Pizza Double Cheese:199,Veg Burger:99,Chicken Burger:119,Double Patty Veg Burger:129,Double Patty Chicken Burger:149,Chicken Sandwich:60,Veg Sandwich:50,Chicken Cheese Sandwich:80,French Fries:50,Chicken Momos:70,Bread Omelette:40,Tea:12,Coffee:15,Milk:15,Horlicks / Boost:20,Lemon Soda:30,Vanilla Milkshake:80,Butterscotch Milkshake:80,Strawberry Milkshake:80,Chocolate Milkshake:80,Vanilla Scoop:60,Strawberry Scoop:60,Butterscotch Scoop:60,Black Currant Scoop:60,Chocolate Scoop:60,Mint Scoop:80,Tender Coconut Scoop:90,Watermelon Mojito:50,Green Apple Mojito:50,Blue Curacao Mojito:50,Mint Mojito:50,Rose Mojito:50,Black Currant Mojito:50,Peach Mojito:50".split(',').map(function(x){var a=x.split(':');return{n:a[0],p:+a[1],on:true}});
var PRICE=function(n){var f=MENU.filter(function(m){return m.n===n})[0];return f?f.p:50};
var ST=['Pending','Accepted','Preparing','Ready','Out for Delivery','Delivered','Rejected','Cancelled'];
var TR={'Pending':['Accepted','Rejected','Cancelled'],'Accepted':['Preparing','Cancelled'],'Preparing':['Ready','Cancelled'],'Ready':['Out for Delivery','Delivered','Cancelled'],'Out for Delivery':['Delivered']};
var CFG={otpMin:30,maxTry:3,dc:30,freeAbove:500};
var staff=[{id:'DS-01',name:'Arun K',mob:'9000000001',email:'',active:true,avail:'Available',gps:true,done:42,avg:24},{id:'DS-02',name:'Karthik R',mob:'9000000002',email:'',active:true,avail:'Available',gps:true,done:35,avg:27,flaky:true},{id:'DS-03',name:'Suresh M',mob:'9000000003',email:'',active:true,avail:'Available',gps:false,done:18,avg:31},{id:'DS-04',name:'Vijay P',mob:'9000000004',email:'',active:false,avail:'Offline',gps:false,done:9,avg:30}];
var seq=1000,orders=[],notes=[],user='Owner';
function mk(name,ph,src,type,its,pay,ps,st,ago,addr,tableNo){var it=its.map(function(x){return{n:x[0],q:x[1],p:PRICE(x[0])}}),sub=it.reduce(function(s,i){return s+i.p*i.q},0),dc=type==='Delivery'&&sub<CFG.freeAbove?CFG.dc:0;
 var t=NOW-ago*60000,o={id:'TP-'+(++seq),name:name,ph:ph,src:src,type:type,tableNo:tableNo||'',items:it,sub:sub,dc:dc,disc:0,total:sub+dc,pay:pay,ps:ps,ref:pay==='Online'&&ps==='Paid'?'pay_demo'+seq:'',st:'Pending',at:t,eta:'',staff:'',addr:addr||'',land:addr?'Near bus stand':'',ins:'',otp:'',otpExp:0,tries:0,otpOk:false,tl:[{t:t,s:'Pending',by:src==='Website'?'Customer':'Staff',n:'Order received'}],hist:[],ex:[],gpsAt:0,prog:0};
 o.st=st;if(st!=='Pending')o.tl.push({t:t+6e4,s:st,by:'Admin',n:'(seed)'});if(st==='Out for Delivery'){o.staff='DS-01';o.otp='4821';o.otpExp=NOW+CFG.otpMin*60000;o.gpsAt=NOW;o.prog=.4;o.hist.push({t:t,s:'DS-01',by:'Admin'})}
 if(st==='Delivered')o.otpOk=true;return o}
function seed(){var A='12/4 Main Road, Ulagalapadi';
 orders=[
 mk('Karthi (Table 1)','9876500099','QR Scanner','Table',[['Tea',2],['Coffee',1],['Chicken Pizza',1],['Chicken Momos',1]],'COD','Pending','Preparing',3,'Table 1','Table 1'),
 mk('Sanjay (Table 3)','9876500088','QR Scanner','Table',[['Mint Mojito',2],['French Fries',1]],'Online','Paid','Pending',1,'Table 3','Table 3'),
 mk('Ravi','9876500001','Website','Delivery',[['Chicken Pizza',1],['French Fries',2]],'Online','Paid','Pending',4,A),
 mk('Meena','9876500002','Phone','Pickup',[['Veg Burger',2],['Mint Mojito',2]],'COD','Pending','Pending',9),
 mk('Anand','9876500003','Website','Delivery',[['Fried Chicken',2],['Chocolate Milkshake',2]],'Online','Paid','Preparing',22,'5 Temple St, Moongilthuraippattu'),
 mk('Priya','9876500004','Phone','Delivery',[['Chicken Burger',3]],'COD','Pending','Ready',35,'33 Lake Rd, Ulagalapadi'),
 mk('Divya','9876500005','Website','Delivery',[['Double Patty Chicken Burger',2],['Popcorn Chicken',1]],'Online','Paid','Out for Delivery',50,'8 School Lane, Ulagalapadi'),
 mk('Gopal','9876500006','Phone','Delivery',[['Veg Pizza Double Cheese',2]],'COD','Pending','Out for Delivery',44,'27 Market St, Ulagalapadi'),
 mk('Lakshmi','9876500007','Website','Pickup',[['Chicken Sandwich',2],['Tea',2]],'Online','Paid','Delivered',180),
 mk('Sathya','9876500008','Phone','Delivery',[['Chicken Pizza Double Cheese',1]],'COD','Paid','Delivered',210,'Anna Nagar, Ulagalapadi')];
}
function save(){try{LSB.setItem('tp_admin',JSON.stringify({orders:orders,staff:staff,notes:notes,seq:seq,menu:MENU}))}catch(e){}}
function load(){try{var d=JSON.parse(LSB.getItem('tp_admin')||'null');if(d){orders=d.orders;staff=d.staff;notes=d.notes;seq=d.seq;d.menu&&d.menu.forEach(function(m,i){if(MENU[i])MENU[i].on=m.on});return}}catch(e){}seed()}
load();
var PERM={Owner:{nav:'all',order:1,assign:1,exc:1,pay:1,cfg:1,menu:1},Admin:{nav:'all-set',order:1,assign:1,pay:1,menu:1},'Order Staff':{nav:['dash','orders','tables','phone','menu','rev'],order:1},'Delivery Manager':{nav:['dash','orders','staff','live'],assign:1}};
var NAV=[['dash','Dashboard'],['orders','Orders'],['tables','🍽 Table Orders'],['phone','Create Phone Order'],['menu','Menu Management'],['staff','Delivery Staff'],['live','Live Deliveries'],['pay','Payments'],['rev','Customer Reviews'],['rep','Reports'],['set','Settings']];
var can=function(k){return !!PERM[user][k]};
var allowed=function(k){var n=PERM[user].nav;return n==='all'||(n==='all-set'&&k!=='set')||(Array.isArray(n)&&n.indexOf(k)>-1)};
var view='dash',F={q:'',d:'all',from:'',to:'',src:'',type:'',st:''};
function toast(m){var t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(function(){t.remove()},2200)}
function ts(t){var d=new Date(t);return d.toLocaleString('en-IN',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})}
function notify(o,msg){notes.unshift({t:Date.now(),to:'+91 '+o.ph.slice(0,2)+'XXXXXX'+o.ph.slice(-2),id:o.id,msg:msg,ch:'SMS + WhatsApp',s:'Simulated (not sent)'});notes=notes.slice(0,30)}
var MSG={Pending:'Order received',Accepted:'Order confirmed',Rejected:'Order rejected',Preparing:'Preparation started',Ready:'Order is ready','Out for Delivery':'Delivery started','Delivered':'Delivery completed',Cancelled:'Order cancelled'};
function setSt(o,to,note){if(user==='Delivery Manager'&&to!=='Out for Delivery'&&to!=='Delivered'){toast('Not permitted for your role');return false}
 if((TR[o.st]||[]).indexOf(to)<0){toast('Invalid transition: '+o.st+' → '+to);return false}
 if(to==='Delivered'&&o.type==='Delivery'&&!o.otpOk){toast('Delivery requires OTP verification');return false}
 if(to==='Out for Delivery'&&(o.type!=='Delivery'||!o.staff)){toast('Assign delivery staff first');return false}
 o.st=to;o.tl.push({t:Date.now(),s:to,by:user,n:note||''});notify(o,MSG[to]);
 if(to==='Out for Delivery'){o.otp=String(1000+Math.floor(Math.random()*9000));o.otpExp=Date.now()+CFG.otpMin*60000;o.tries=0;o.gpsAt=Date.now();o.prog=.05}
 if(to==='Delivered'&&o.pay==='COD')o.ps='Paid';
 if((to==='Cancelled'||to==='Rejected')&&o.ps==='Paid'&&o.pay==='Online')o.ps='Refund initiated';
 save();return true}
function ask(title,cb,ph){var m=$('#mo');m.innerHTML='<div class="ov"><div class="md" style="max-width:420px"><h2>'+esc(title)+'</h2><input class="i" id="ai" placeholder="'+esc(ph||'')+'"><div class="f" style="margin-top:12px"><button class="btn" id="ao">OK</button><button class="btn l" id="ac">Close</button></div></div></div>';
 $('#ai').focus();$('#ac').onclick=function(){m.innerHTML=''};$('#ao').onclick=function(){var v=$('#ai').value.trim();if(!v){toast('Required');return}m.innerHTML='';cb(v)}}
function modal(h){$('#mo').innerHTML='<div class="ov"><div class="md">'+h+'<div style="margin-top:12px"><button class="btn l" id="mc">Close</button></div></div></div>';$('#mc').onclick=function(){$('#mo').innerHTML=''}}
var tag=function(s){return '<span class="tag s-'+esc(s)+'">'+esc(s)+'</span>'};
var tod=function(t){return new Date(t).toDateString()===new Date().toDateString()};
function inRange(o){var d=new Date(o.at).toDateString();if(F.d==='today')return tod(o.at);if(F.d==='yday')return d===new Date(NOW-D).toDateString();if(F.d==='cust'){var a=F.from?new Date(F.from).getTime():0,b=F.to?new Date(F.to).getTime()+D:9e15;return o.at>=a&&o.at<b}return true}
var TD=function(){return orders.filter(function(o){return tod(o.at)})};
function cnt(l,s){return l.filter(function(o){return o.st===s}).length}

var V={};
V.dash=function(){var l=TD(),rev=l.filter(function(o){return o.st!=='Cancelled'&&o.st!=='Rejected'}).reduce(function(s,o){return s+o.total},0);
 var tblCnt = orders.filter(function(o){return o.type==='Table' && o.st!=='Delivered' && o.st!=='Cancelled'}).length;
 var c=[['Total Orders',l.length],['Active Table Orders',tblCnt],['New Orders',cnt(l,'Pending')],['Preparing',cnt(l,'Preparing')+cnt(l,'Accepted')],['Ready',cnt(l,'Ready')],['Out for Delivery',cnt(l,'Out for Delivery')],['Completed',cnt(l,'Delivered')],['Revenue (excl. cancelled)',R(rev)]];
 var wk=[18,24,21,30,27,38,l.length],rv=[3100,4200,3700,5200,4600,6900,rev],dn=['Mon','Tue','Wed','Thu','Fri','Sat','Today'];var mxo=Math.max.apply(0,wk),mxr=Math.max.apply(0,rv);
 var web=orders.filter(function(o){return o.src==='Website'||o.src==='QR Scanner'}).length,ph=orders.length-web,pc=Math.round(web/orders.length*100);
 var dist=ST.map(function(s){var n=cnt(orders,s);return '<div class="hb"><span>'+s+'</span><i style="width:'+n/orders.length*100+'%"></i><b>'+n+'</b></div>'}).join('');
 return '<div class="cards">'+c.map(function(x,i){return '<div class="card'+(i===1?' hl':'')+'"><small>'+x[0]+'</small><b>'+x[1]+'</b></div>'}).join('')+'</div><div class="grid2">'+
 '<div class="box"><h2>Daily orders</h2><div class="bars">'+wk.map(function(v,i){return '<div><i style="height:'+v/mxo*100+'%"></i>'+v+'<br>'+dn[i]+'</div>'}).join('')+'</div></div>'+
 '<div class="box"><h2>Weekly revenue (₹)</h2><div class="bars">'+rv.map(function(v,i){return '<div><i style="height:'+v/mxr*100+'%"></i>'+v+'<br>'+dn[i]+'</div>'}).join('')+'</div></div>'+
 '<div class="box"><h2>Website/QR vs Phone orders</h2><div class="donut" style="background:conic-gradient(var(--o) 0 '+pc+'%,var(--n) 0)"></div><p>🟠 Web/QR '+web+' · 🔵 Phone '+ph+'</p></div>'+
 '<div class="box"><h2>Order status distribution</h2>'+dist+'</div></div>'}

/* NEW: TABLE ORDERS VIEW */
V.tables=function(){
  var tables = ['Table 1','Table 2','Table 3','Table 4','Table 5','Table 6','Table 7','Table 8'];
  var tOrders = orders.filter(function(o){ return o.type === 'Table' && o.st !== 'Cancelled' && o.st !== 'Rejected'; });
  
  var cardsHtml = tables.map(function(tName){
    var active = tOrders.filter(function(o){ return (o.tableNo === tName || o.addr === tName) && o.st !== 'Delivered'; });
    if(!active.length){
      return '<div class="tcard free"><div class="tcard-head"><h3>'+tName+'</h3><span class="tag">Available</span></div><p style="color:var(--m);font-size:.9rem">No active QR orders on this table.</p></div>';
    }
    return active.map(function(o){
      var btns = '';
      if(o.st==='Pending') btns += '<button class="btn s" data-ta="Preparing" data-id="'+o.id+'">Accept & Prepare</button>';
      if(o.st==='Accepted'||o.st==='Preparing') btns += '<button class="btn s d" data-ta="Ready" data-id="'+o.id+'">Mark Ready</button>';
      if(o.st==='Ready') btns += '<button class="btn s g" data-ta="Delivered" data-id="'+o.id+'">Served & Paid</button>';
      
      return '<div class="tcard">' +
        '<div class="tcard-head"><h3>🍽 '+esc(tName)+'</h3>'+tag(o.st)+'</div>' +
        '<div style="font-size:.88rem;color:var(--m)"><b>'+esc(o.name)+'</b> · '+o.id+' · '+ts(o.at)+'</div>' +
        (o.ins ? '<div class="warn">Note: '+esc(o.ins)+'</div>' : '') +
        '<ul class="titems">' + o.items.map(function(i){ return '<li><span><b>'+i.q+'×</b> '+esc(i.n)+'</span><span>'+R(i.p*i.q)+'</span></li>'; }).join('') + '</ul>' +
        '<div class="row"><b>Total Bill ('+o.pay+')</b><b style="color:var(--o);font-size:1.1rem">'+R(o.total)+'</b></div>' +
        '<div class="f" style="margin-top:6px;margin-bottom:0">'+btns+' <button class="btn s l" data-open="'+o.id+'">Details</button></div>' +
      '</div>';
    }).join('');
  }).join('');

  return '<div class="demo">📱 QR Scanner Dine-In Orders: Customers scanning the QR code on their table appear live here.</div><div class="tgrid">'+cardsHtml+'</div>';
};

function filt(){var q=F.q.toLowerCase();return orders.filter(function(o){return inRange(o)&&(!F.src||o.src===F.src)&&(!F.type||o.type===F.type)&&(!F.st||o.st===F.st)&&(!q||(o.id+o.name+o.ph+(o.tableNo||'')).toLowerCase().indexOf(q)>-1)}).sort(function(a,b){return b.at-a.at})}
var opt=function(a,v){return a.map(function(x){return '<option'+(x===v?' selected':'')+'>'+x+'</option>'}).join('')};
V.orders=function(){return '<div class="f"><input id="fq" placeholder="Search ID, name, table, phone" value="'+esc(F.q)+'"><select id="fd"><option value="all">All dates</option><option value="today"'+(F.d==='today'?' selected':'')+'>Today</option><option value="yday"'+(F.d==='yday'?' selected':'')+'>Yesterday</option><option value="cust"'+(F.d==='cust'?' selected':'')+'>Custom range</option></select>'+(F.d==='cust'?'<input type="date" id="ff" value="'+F.from+'" aria-label="From"><input type="date" id="ft" value="'+F.to+'" aria-label="To">':'')+
 '<select id="fs"><option value="">All sources</option>'+opt(['Website','QR Scanner','Phone'],F.src)+'</select><select id="fy"><option value="">Delivery + Pickup + Table</option>'+opt(['Delivery','Pickup','Table'],F.type)+'</select><select id="fst"><option value="">All statuses</option>'+opt(ST,F.st)+'</select></div><div class="box tw"><table><thead><tr><th>ID</th><th>Customer</th><th>Phone</th><th>Source</th><th>Type / Table</th><th>Items</th><th>Total</th><th>Payment</th><th>Pay status</th><th>Status</th><th>Date/time</th><th></th></tr></thead><tbody>'+
 filt().map(function(o){return '<tr><td><b>'+o.id+'</b></td><td>'+esc(o.name)+'</td><td>'+esc(o.ph)+'</td><td>'+o.src+'</td><td><b>'+(o.tableNo?esc(o.tableNo):o.type)+'</b></td><td>'+o.items.map(function(i){return i.q+'× '+esc(i.n)}).join(', ')+'</td><td>'+R(o.total)+'</td><td>'+o.pay+'</td><td>'+tag(o.ps)+'</td><td>'+tag(o.st)+'</td><td>'+ts(o.at)+'</td><td><button class="btn s" data-open="'+o.id+'">Open</button></td></tr>'}).join('')+'</tbody></table></div>'}
function det(id){var o=orders.filter(function(x){return x.id===id})[0],a='';
 var nx=TR[o.st]||[];
 if(can('order')){if(o.st==='Pending')a+='<button class="btn s" data-a="accept" data-id="'+id+'">Accept</button><button class="btn x s" data-a="reject" data-id="'+id+'">Reject</button>';
  if(o.st==='Accepted')a+='<button class="btn s" data-a="prep" data-id="'+id+'">Mark preparing</button>';
  if(o.st==='Preparing')a+='<button class="btn s" data-a="ready" data-id="'+id+'">Mark ready</button>';
  if(o.st==='Ready'&&(o.type==='Pickup'||o.type==='Table'))a+='<button class="btn s" data-a="hand" data-id="'+id+'">'+(o.type==='Table'?'Mark Served & Paid':'Mark picked up')+'</button>';
  if(nx.indexOf('Cancelled')>-1)a+='<button class="btn x s" data-a="cancel" data-id="'+id+'">Cancel</button>';
  if(['Accepted','Preparing','Ready'].indexOf(o.st)>-1)a+='<button class="btn l s" data-a="eta" data-id="'+id+'">Set prep time</button>'}
 if(can('assign')&&o.type==='Delivery'&&['Accepted','Preparing','Ready','Out for Delivery'].indexOf(o.st)>-1)a+='<button class="btn d s" data-a="assign" data-id="'+id+'">'+(o.staff?'Reassign':'Assign')+' staff</button>';
 if(o.type==='Delivery'&&o.st==='Ready'&&o.staff&&(can('assign')||can('order')))a+='<button class="btn s" data-a="start" data-id="'+id+'">Start delivery</button>';
 if(o.st==='Out for Delivery'){a+='<button class="btn d s" data-a="otp" data-id="'+id+'">Staff app: enter OTP</button><button class="btn l s" data-a="loc" data-id="'+id+'">View location</button>';if(can('exc'))a+='<button class="btn x s" data-a="exc" data-id="'+id+'">OTP exception (logged)</button>'}
 var otpS=o.type!=='Delivery'?'Not needed ('+o.type+')':o.otpOk?'<span class="ok">Verified</span>':o.st==='Out for Delivery'?'Sent to customer':'Not generated yet';
 modal('<div class="row"><h2>'+o.id+' '+tag(o.st)+'</h2><span>'+o.src+' · '+(o.tableNo||o.type)+'</span></div><div class="kv"><div><b>Customer</b><br>'+esc(o.name)+' · '+esc(o.ph)+'</div><div><b>Location / Table</b><br>'+(esc(o.tableNo||o.addr)||'— (pickup)')+'</div><div><b>Instructions</b><br>'+(esc(o.ins)||'—')+'</div><div><b>Payment</b><br>'+o.pay+' · '+tag(o.ps)+'</div></div>'+
 '<h2 style="margin-top:12px">Items</h2>'+o.items.map(function(i){return '<div class="row"><span>'+i.q+' × '+esc(i.n)+'</span><span>'+R(i.q*i.p)+'</span></div>'}).join('')+'<div class="row"><b>Total</b><b>'+R(o.total)+'</b></div>'+
 '<p style="margin-top:8px"><b>OTP status:</b> '+otpS+'</p>'+
 '<h2 style="margin-top:12px">Timeline</h2><ul class="tl">'+o.tl.map(function(e){return '<li><b>'+e.s+'</b> · '+ts(e.t)+' · by '+esc(e.by)+(e.n?' · '+esc(e.n):'')+'</li>'}).join('')+'</ul>'+
 '<div class="f" style="margin-top:12px">'+(a||'<span class="tag">No actions available</span>')+'</div>')}
var staffName=function(id){var s=staff.filter(function(x){return x.id===id})[0];return s?s.name+' ('+id+')':id};
var load2=function(id){return orders.filter(function(o){return o.staff===id&&(o.st==='Out for Delivery'||o.st==='Ready')}).length};
function act(a,id){var o=orders.filter(function(x){return x.id===id})[0];
 if(a==='accept')ask('Estimated preparation time (minutes)',function(v){if(!/^\d{1,3}$/.test(v)){toast('Enter minutes');return}o.eta=+v;if(setSt(o,'Accepted','ETA '+v+' min')){toast('Order accepted');done(id)}},'e.g. 20');
 else if(a==='reject')ask('Reason for rejection',function(v){if(setSt(o,'Rejected',v)){toast('Order rejected');done(id)}});
 else if(a==='cancel')ask('Reason for cancellation',function(v){if(setSt(o,'Cancelled',v)){toast('Order cancelled');done(id)}});
 else if(a==='eta')ask('Estimated preparation time (minutes)',function(v){if(/^\d{1,3}$/.test(v)){o.eta=+v;o.tl.push({t:Date.now(),s:o.st,by:user,n:'ETA set '+v+' min'});save();done(id)}});
 else if(a==='prep'){setSt(o,'Preparing');done(id)}else if(a==='ready'){setSt(o,'Ready');done(id)}else if(a==='hand'){setSt(o,'Delivered',o.type==='Table'?'Served at table':'Picked up');done(id)}
 else if(a==='start'){if(setSt(o,'Out for Delivery','Started by '+staffName(o.staff))){toast('Delivery started');done(id)}}
 else if(a==='assign')assign(o);
 else if(a==='otp')ask('Enter customer OTP',function(v){if(v===o.otp){o.otpOk=true;setSt(o,'Delivered','OTP verified');toast('Delivered')}else{toast('Wrong OTP')}save();done(id)},'4-digit code');
 else if(a==='loc'){$('#mo').innerHTML='';go('live')}}
function done(id){save();render(false);det(id)}
function assign(o){modal('<h2>Assign delivery staff · '+o.id+'</h2>'+staff.map(function(s){var dis=!s.active||(o.staff===s.id);return '<div class="mi"><span><b>'+esc(s.name)+'</b> <small>'+s.id+' · '+(s.active?s.avail:'Inactive')+' · '+load2(s.id)+' active</small></span><span>'+(s.gps?'📍':'🚫GPS')+'</span><button class="btn s" data-pick="'+s.id+'" data-id="'+o.id+'"'+(dis?' disabled':'')+'>'+(o.staff===s.id?'Current':'Assign')+'</button></div>'}).join(''))}
V.phone=function(){return '<div class="demo">Phone orders are saved to the same central order list.</div><div class="grid2"><div class="box"><h2>Customer</h2><label for="pn">Name</label><input class="i" id="pn" maxlength="40"><label for="pp">Mobile number</label><input class="i" id="pp" inputmode="tel" maxlength="10"><label for="pt">Order type</label><select class="i" id="pt"><option>Delivery</option><option>Pickup</option></select><div id="adr"><label for="pa">Address</label><textarea class="i" id="pa"></textarea></div><label for="pm">Payment method</label><select class="i" id="pm"><option>COD</option><option>Online</option></select></div>'+
 '<div class="box"><h2>Items</h2><input class="i" id="mq" placeholder="Search menu"><div id="ml" style="max-height:260px;overflow:auto;margin:8px 0"></div><h2>Order summary</h2><div id="sm"></div><button class="btn" id="sv" style="width:100%;margin-top:10px">Save phone order</button></div></div>'}
var cart={};
function pml(){var q=($('#mq')||{value:''}).value.toLowerCase();$('#ml').innerHTML=MENU.filter(function(m){return m.on&&m.n.toLowerCase().indexOf(q)>-1}).map(function(m){return '<div class="mi"><span>'+esc(m.n)+' <small>'+R(m.p)+'</small></span><span><button class="btn s l" data-q="-1" data-n="'+esc(m.n)+'">−</button> '+(cart[m.n]||0)+' <button class="btn s" data-q="1" data-n="'+esc(m.n)+'">+</button></span><span></span></div>'}).join('');psum()}
function calc(){var sub=0;Object.keys(cart).forEach(function(n){sub+=cart[n]*PRICE(n)});var del=$('#pt').value==='Delivery',dc=del&&sub>0&&sub<CFG.freeAbove?CFG.dc:0;return{sub:sub,dc:dc,t:sub+dc}}
function psum(){var c=calc();$('#sm').innerHTML=Object.keys(cart).map(function(n){return '<div class="row"><span>'+cart[n]+' × '+esc(n)+'</span><span>'+R(cart[n]*PRICE(n))+'</span></div>'}).join('')+'<div class="row"><b>Total</b><b>'+R(c.t)+'</b></div>';$('#adr').style.display=$('#pt').value==='Delivery'?'':'none'}
function savePhone(){var nm=$('#pn').value.trim(),ph=$('#pp').value.trim(),ty=$('#pt').value,ad=$('#pa').value.trim();
 if(nm.length<2)return toast('Enter customer name');if(!/^[6-9]\d{9}$/.test(ph))return toast('Enter valid 10-digit mobile');if(!Object.keys(cart).length)return toast('Add at least one item');
 var c=calc(),it=Object.keys(cart).map(function(n){return{n:n,q:cart[n],p:PRICE(n)}});
 var o={id:'TP-'+(++seq),name:nm,ph:ph,src:'Phone',type:ty,tableNo:'',items:it,sub:c.sub,dc:c.dc,disc:0,total:c.t,pay:$('#pm').value,ps:'Pending',ref:'',st:'Pending',at:Date.now(),eta:'',staff:'',addr:ty==='Delivery'?ad:'',land:'',ins:'',otp:'',otpExp:0,tries:0,otpOk:false,tl:[{t:Date.now(),s:'Pending',by:user,n:'Phone order created'}],hist:[],ex:[],gpsAt:0,prog:0};
 orders.unshift(o);save();cart={};go('orders');toast('Order '+o.id+' saved')}
V.menu=function(){return '<div class="box tw"><h2>Menu availability</h2>'+MENU.map(function(m,i){return '<div class="mi"><span>'+esc(m.n)+'</span><span>'+R(m.p)+'</span><button class="btn s '+(m.on?'':'x')+'" data-mt="'+i+'">'+(m.on?'Available':'Hidden')+'</button></div>'}).join('')+'</div>'}
V.staff=function(){return '<div class="box tw"><table><thead><tr><th>ID</th><th>Name</th><th>Mobile</th><th>Status</th><th>Completed</th></tr></thead><tbody>'+staff.map(function(s){return '<tr><td>'+s.id+'</td><td>'+esc(s.name)+'</td><td>'+esc(s.mob)+'</td><td>'+(s.active?'Active':'Inactive')+'</td><td>'+s.done+'</td></tr>'}).join('')+'</tbody></table></div>'}
V.live=function(){return '<div class="box"><h2>Live Deliveries</h2><p>Active delivery tracking view.</p></div>'}
V.pay=function(){return '<div class="box tw"><table><thead><tr><th>Order</th><th>Type</th><th>Method</th><th>Amount</th><th>Status</th></tr></thead><tbody>'+orders.map(function(o){return '<tr><td>'+o.id+'</td><td>'+(o.tableNo||o.type)+'</td><td>'+o.pay+'</td><td>'+R(o.total)+'</td><td>'+tag(o.ps)+'</td></tr>'}).join('')+'</tbody></table></div>'}
V.rev=function(){return '<div class="box"><b>Google Maps Rating: 4.3/5 (18 reviews)</b></div>'}
V.rep=function(){return '<div class="box"><h2>Reports</h2><p>Total Orders: '+orders.length+'</p></div>'}
V.set=function(){return '<div class="box"><button class="btn x s" id="rs">Reset demo data</button></div>'}

function nav(){$('#nav').innerHTML=NAV.filter(function(n){return allowed(n[0])}).map(function(n){return '<button data-v="'+n[0]+'" class="'+(n[0]===view?'on':'')+'">'+n[1]+'</button>'}).join('');$('#who').textContent=user;$('#bc').textContent=orders.filter(function(o){return o.st==='Pending'}).length}
function render(top){if(!allowed(view))view='dash';nav();$('#ttl').textContent=NAV.filter(function(n){return n[0]===view})[0][1];$('#v').innerHTML=V[view]();
 if(view==='phone'){pml();$('#pt').onchange=psum;$('#mq').oninput=pml;$('#sv').onclick=savePhone}
 if(view==='orders'){var b=function(id,k){var e=$(id);if(e)e.addEventListener('input',function(){F[k]=e.value;render()})};b('#fq','q');b('#fd','d');b('#fs','src');b('#fy','type');b('#fst','st')}
 if(top!==false)window.scrollTo(0,0)}
function go(v){view=v;$('#sb').classList.remove('open');render()}
document.addEventListener('click',function(e){var t=e.target.closest('button');if(!t)return;var d=t.dataset;
 if(d.v)go(d.v);else if(d.open)det(d.open);else if(d.a)act(d.a,d.id);
 else if(d.ta){
   var o=orders.filter(function(x){return x.id===d.id})[0];
   if(o){ o.st=d.ta; if(d.ta==='Delivered')o.ps='Paid'; o.tl.push({t:Date.now(),s:d.ta,by:user,n:'Table status updated'}); save(); render(false); toast(o.tableNo+' → '+d.ta); }
 }
 else if(d.pick){var o=orders.filter(function(x){return x.id===d.id})[0],s=staff.filter(function(x){return x.id===d.pick})[0];o.staff=s.id;o.hist.push({t:Date.now(),s:s.id,by:user});save();render(false);det(o.id)}
 else if(d.q){var n=d.n,v=(cart[n]||0)+ +d.q;if(v<=0)delete cart[n];else cart[n]=v;pml()}
 else if(d.mt!==undefined){MENU[d.mt].on=!MENU[d.mt].on;save();render(false)}
 else if(t.id==='sv')savePhone();
 else if(t.id==='rs'){try{LSB.removeItem('tp_admin')}catch(x){}location.reload()}
 else if(t.id==='mb')$('#sb').classList.toggle('open')});
$('#role').onchange=function(e){user=e.target.value;render()};
window.addEventListener('tpsync',function(){load();if(!$('#mo').innerHTML)render(false)});
window.TPAdmin={add:function(o){o.id='TP-'+(++seq);orders.unshift(o);notify(o,MSG.Pending);save();toast(o.tableNo ? '🍽 New QR Order on '+o.tableNo : 'New order '+o.id);if(!$('#mo').innerHTML)render(false);return o.id}};
render();save();
})();
</script></body></html>`;
