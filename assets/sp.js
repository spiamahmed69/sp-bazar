
var PRODUCTS = [{"id": 1, "name": "Sukkari Malaki Dates 3kg", "variants": [["3 Kg", 4000, 4500]], "img": "/assets/img/product-1.webp"}, {"id": 2, "name": "Pure Moringa Leaf Powder", "variants": [["250 gm", 600], ["500 gm", 1200], ["1 Kg", 2300], ["1.5 Kg", 3500]], "img": "/assets/img/product-2.webp"}, {"id": 3, "name": "Organic Red Mashkalai Dal 1 Kg", "variants": [["1 Kg", 250, 299]], "img": "/assets/img/product-3.webp"}, {"id": 4, "name": "Pure Cold Pressed Mustard Oil", "variants": [["500 ml", 230], ["1 Litre", 450], ["2 Litre", 880], ["5 Litre", 1480, 1530]], "img": "/assets/img/product-4.webp"}, {"id": 5, "name": "Pure Mustard Flower Honey", "variants": [["500 gm", 550, 600], ["1 Kg", 1100], ["2 Kg", 2350]], "img": "/assets/img/product-5.webp"}, {"id": 6, "name": "Premium Madinah Ajwa Dates", "variants": [["250 gm", 400], ["500 gm", 800], ["1 Kg", 1600], ["3 Kg", 4000]], "img": "/assets/img/product-6.webp"}, {"id": 7, "name": "Organic Chili Powder Combo", "variants": [["Combo — 4 Jars", 1500], ["Combo — 8 Jars", 2800]], "img": "/assets/img/product-7.webp"}, {"id": 8, "name": "Organic Herbal Green Tea", "variants": [["100 gm", 600], ["250 gm", 1400], ["500 gm", 2500]], "img": "/assets/img/product-8.webp"}, {"id": 9, "name": "Premium Mixed Nuts and Berries", "variants": [["250 gm", 320], ["500 gm", 620], ["1 Kg", 1300]], "img": "/assets/img/product-9.jpeg"}, {"id": 10, "name": "Organic Himalayan Pink Salt", "variants": [["500 gm", 200], ["1 Kg", 380], ["2 Kg", 600]], "img": "/assets/img/product-10.png"}, {"id": 11, "name": "Premium Organic Red Rice", "variants": [["1 Kg", 100], ["2 Kg", 190], ["5 Kg", 400]], "img": "/assets/img/product-11.jpeg"}, {"id": 12, "name": "Pure Cow Ghee", "variants": [["250 gm", 380], ["500 gm", 720], ["1 Kg", 1350]], "img": "/assets/img/product-12.webp"}, {"id": 13, "name": "Organic Pomegranate Juice", "variants": [["500 ml", 350], ["1 Litre", 650]], "img": "/assets/img/product-13.webp"}, {"id": 14, "name": "Whole Wheat Flour (Atta)", "variants": [["1 Kg", 95], ["5 Kg", 450]], "img": "/assets/img/product-14.png"}, {"id": 15, "name": "Organic Spirulina Powder", "variants": [["100 gm", 450], ["250 gm", 1050]], "img": "/assets/img/product-15.jpeg"}, {"id": 16, "name": "Family Grocery Combo", "variants": [["Monthly Pack", 2890, 3400], ["Family Pack", 5355, 6300]], "img": "/assets/img/product-16.webp"}, {"id": 17, "name": "Sundarban Natural Honey", "variants": [["500 gm", 650], ["1 Kg", 1250]], "img": "/assets/img/product-17.webp"}, {"id": 18, "name": "Premium Medjool Dates", "variants": [["500 gm", 950], ["1 Kg", 1800]], "img": "/assets/img/product-18.webp"}];
var WA = '8801400661593', EMAIL = 'support@spbazar.com.bd';
function $(s, r){ return (r||document).querySelector(s); }
function $$(s, r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); }
function tk(n){ return '৳' + Number(n).toLocaleString('en-IN'); }
function prod(id){ for(var i=0;i<PRODUCTS.length;i++) if(PRODUCTS[i].id===id) return PRODUCTS[i]; }
function getCart(){ try { return JSON.parse(localStorage.getItem('spbazar_cart')||'{}'); } catch(e){ return {}; } }
function setCart(c){ localStorage.setItem('spbazar_cart', JSON.stringify(c)); syncBadges(); }
function getUser(){ try { return JSON.parse(localStorage.getItem('spbazar_user')||'null'); } catch(e){ return null; } }
function setUser(u){ if(u) localStorage.setItem('spbazar_user', JSON.stringify(u)); else localStorage.removeItem('spbazar_user'); syncBadges(); }
function getOrders(){ try { return JSON.parse(localStorage.getItem('spbazar_orders')||'[]'); } catch(e){ return []; } }
function cartCount(){ var c=getCart(), n=0; for(var k in c) n+=c[k].qty; return n; }
function cartTotal(){ var c=getCart(), t=0; for(var k in c){ var it=c[k], p=prod(it.pid); if(p) t+=p.variants[it.vi][1]*it.qty; } return t; }
function syncBadges(){ var n=cartCount(); $$('[data-cart-count]').forEach(function(b){ b.textContent=n; b.style.display=n?'grid':'none'; }); var u=getUser(), al=$('#accountLabel'); if(al) al.textContent=u?u.name.split(' ')[0]:'Sign In'; }
function toast(m){ var t=$('#toast'); if(!t) return; t.textContent=m; t.classList.add('show'); setTimeout(function(){ t.classList.remove('show'); }, 2400); }
function addToCart(pid, vi, qty){ var c=getCart(), k=pid+':'+(vi||0); if(c[k]) c[k].qty+=qty; else c[k]={pid:pid, vi:vi||0, qty:qty}; setCart(c); toast(prod(pid).name+' added to cart'); }
function goCheckout(){ if(getUser()){ location.href='/cart/'; return; } var next='/cart/'; localStorage.setItem('spbazar_next', next); location.href='/account/?next='+encodeURIComponent(next); }
function buyNow(pid, vi){ addToCart(pid, vi||0, 1); if(getUser()){ location.href='/cart/'; return; } localStorage.setItem('spbazar_next', '/cart/'); location.href='/account/?next='+encodeURIComponent('/cart/'); }
document.addEventListener('click', function(e){
  var a=e.target.closest('[data-add]'); if(a){ addToCart(+a.getAttribute('data-add'), +(a.getAttribute('data-vi')||0), 1); return; }
  var b=e.target.closest('[data-buy]'); if(b){ buyNow(+b.getAttribute('data-buy'), +(b.getAttribute('data-vi')||0)); return; }
  var d=e.target.closest('[data-close-drawer]'); if(d){ var dr=$('#drawer'); if(dr) dr.classList.remove('open'); return; }
});
document.addEventListener('DOMContentLoaded', function(){
  syncBadges();
  var hb=$('#hambBtn'), mb=$('#moreBtn'), dr=$('#drawer');
  if(hb&&dr) hb.addEventListener('click', function(){ dr.classList.add('open'); });
  if(mb&&dr) mb.addEventListener('click', function(){ dr.classList.add('open'); });
  // hero slider
  var slides=$$('.hero-slider .slide'), dots=$$('.hero-dots button'), si=0;
  function showSlide(i){ if(!slides.length) return; si=(i+slides.length)%slides.length; slides.forEach(function(s,j){ s.classList.toggle('on', j===si); }); dots.forEach(function(x,j){ x.classList.toggle('on', j===si); }); }
  dots.forEach(function(x,j){ x.addEventListener('click', function(){ showSlide(j); }); });
  if(slides.length>1) setInterval(function(){ showSlide(si+1); }, 6000);
  // product page: variants, qty, tabs
  var varBtns=$$('#varOpts button');
  varBtns.forEach(function(btn){ btn.addEventListener('click', function(){ varBtns.forEach(function(x){ x.classList.remove('on'); }); btn.classList.add('on'); var vi=+btn.getAttribute('data-vi'); var priceEl=$('#pdPrice'); var p=prod(+document.body.getAttribute('data-pid')); if(p&&priceEl){ var v=p.variants[vi]; priceEl.innerHTML=(v[2]?'<s>'+tk(v[2])+'</s> ':'')+tk(v[1]); var vn=$('#pdVarName'); if(vn) vn.textContent=v[0]; } $$('[data-add],[data-buy]').forEach(function(x){ x.setAttribute('data-vi', vi); }); }); });
  var q=$('#qInput');
  var qm=$('#qMinus'), qp=$('#qPlus');
  if(qm&&q) qm.addEventListener('click', function(){ q.value=Math.max(1, (+q.value||1)-1); });
  if(qp&&q) qp.addEventListener('click', function(){ q.value=(+q.value||1)+1; });
  var pdAdd=$('#pdAdd'); if(pdAdd) pdAdd.addEventListener('click', function(){ var p=prod(+document.body.getAttribute('data-pid')); var vi=+(($('.var-opts button.on')||{}).getAttribute?$('.var-opts button.on').getAttribute('data-vi'):0); addToCart(p.id, vi, +($('#qInput')?$('#qInput').value:1)||1); });
  var pdBuy=$('#pdBuy'); if(pdBuy) pdBuy.addEventListener('click', function(){ var vi=+(($('.var-opts button.on')||{}).getAttribute?$('.var-opts button.on').getAttribute('data-vi'):0); buyNow(+document.body.getAttribute('data-pid'), vi); });
  $$('.tab-btns button').forEach(function(btn){ btn.addEventListener('click', function(){ $$('.tab-btns button').forEach(function(x){ x.classList.remove('on'); }); btn.classList.add('on'); var bodies=$$('.tab-body'); bodies.forEach(function(x){ x.style.display='none'; }); var idx=+btn.getAttribute('data-tab'); if(bodies[idx]) bodies[idx].style.display='block'; }); });
  // shop: sort + search filter + sale only
  var sortSel=$('#sortSel');
  function applyShop(){ var q=(new URLSearchParams(location.search).get('q')||'').toLowerCase(); var sale=$('#saleOnly')&&$('#saleOnly').checked; var cards=$$('#shopGrid .pcard'); var vis=0; cards.forEach(function(card){ var name=(card.getAttribute('data-name')||'').toLowerCase(), cat=(card.getAttribute('data-cat')||'').toLowerCase(); var ok=(!q||name.indexOf(q)>=0||cat.indexOf(q)>=0)&&(!sale||card.getAttribute('data-sale')==='1'); card.style.display=ok?'':'none'; if(ok) vis++; }); var cnt=$('#shopCount'); if(cnt) cnt.textContent=vis+' product(s) found'; }
  if(sortSel){ sortSel.addEventListener('change', function(){ var grid=$('#shopGrid'); if(!grid) return; var cards=$$('#shopGrid .pcard'); cards.sort(function(a,b){ var pa=+a.getAttribute('data-price'), pb=+b.getAttribute('data-price'); if(sortSel.value==='low') return pa-pb; if(sortSel.value==='high') return pb-pa; if(sortSel.value==='name') return a.getAttribute('data-name').localeCompare(b.getAttribute('data-name')); return 0; }); cards.forEach(function(c){ grid.appendChild(c); }); }); }
  var saleCb=$('#saleOnly'); if(saleCb) saleCb.addEventListener('change', applyShop);
  applyShop();
  var qInput=$('#searchInput'); if(qInput){ var q0=new URLSearchParams(location.search).get('q'); if(q0) qInput.value=q0; }
  // home load more
  var lm=$('#loadMoreBtn'); if(lm) lm.addEventListener('click', function(){ $$('#homeAllGrid .pcard.extra').forEach(function(c){ c.style.display=''; }); lm.parentElement.style.display='none'; });
  // cart page render
  renderCart();
  // account page
  initAccount();
  // track page
  var tf=$('#trackForm'); if(tf) tf.addEventListener('submit', function(ev){ ev.preventDefault(); var id=$('#trId').value.trim(), ph=$('#trPhone').value.trim(); var orders=getOrders(); var o=null; for(var i=0;i<orders.length;i++){ if(orders[i].id===id && orders[i].phone===ph){ o=orders[i]; break; } } var res=$('#trackResult'), msg=$('#trackMsg'); if(o){ if(msg) msg.style.display='none'; res.innerHTML='<div class="info-card" style="margin-top:18px"><h2>Order '+o.id+'</h2><p>Status: <b>Confirmed</b> — we will call you to confirm, then pack and dispatch your order.</p><p>Items: '+o.items.map(function(it){ return it.name+' ('+it.variant+') x '+it.qty; }).join(', ')+'</p><p>Total: <b>'+tk(o.total)+'</b> • '+o.pay+'</p><p>For live updates, WhatsApp us at 01400 661593 with your order ID.</p></div>'; } else { if(msg){ msg.style.display='block'; msg.textContent='No order found in this browser for that ID and phone number. Orders placed on this device are saved here; for older orders, please WhatsApp 01400 661593 with your order ID.'; } res.innerHTML=''; } });
  // contact form
  var cf=$('#contactForm'); if(cf) cf.addEventListener('submit', function(ev){ ev.preventDefault(); var d=$('#ctDone'); if(d) d.style.display='block'; });
});
function renderCart(){
  var wrap=$('#cartWrap'); if(!wrap) return;
  var c=getCart(), keys=Object.keys(c);
  if(!keys.length){ wrap.innerHTML='<div class="empty-box" style="margin-top:20px"><h3>Your cart is empty</h3><p>Add some pure, healthy food to get started.</p><p style="margin-top:16px"><a class="btn btn-solid" href="/shop/">Continue Shopping</a></p></div>'; return; }
  var rows='', total=0;
  keys.forEach(function(k){ var it=c[k], p=prod(it.pid); if(!p) return; var v=p.variants[it.vi]; total+=v[1]*it.qty;
    rows+='<div class="cart-row"><img src="'+p.img+'" alt="'+p.name+'" /><div><h4>'+p.name+'</h4><span class="vlab">'+v[0]+' • '+tk(v[1])+'</span><br/><button class="rm" data-remove="'+k+'">Remove</button></div><div class="qty"><button data-dec="'+k+'" aria-label="Decrease">−</button><input value="'+it.qty+'" readonly aria-label="Quantity" /><button data-inc="'+k+'" aria-label="Increase">+</button></div><b>'+tk(v[1]*it.qty)+'</b></div>'; });
  var fee=total>=2000?0:60;
  wrap.innerHTML='<div class="cart-layout"><div class="cart-table">'+rows+'</div><aside class="summary"><h3>Cart Totals</h3><div class="sum-row"><span>Subtotal</span><span>'+tk(total)+'</span></div><div class="sum-row"><span>Delivery (Dhaka)</span><span>'+(fee===0?'Free':tk(fee))+'</span></div>'+(fee>0?'<p style="font-size:13px;color:var(--muted);margin:4px 0 0">Add '+tk(2000-total)+' more for free delivery inside Dhaka.</p>':'')+'<div class="sum-row total"><span>Total</span><span>'+tk(total+fee)+'</span></div><button class="btn btn-solid" id="checkoutBtn">Proceed to Checkout</button><p style="font-size:13px;color:var(--muted);margin:10px 0 0">You will be asked to sign in before placing your order.</p><a class="btn btn-line" href="/shop/" style="margin-top:9px">Continue Shopping</a><p style="font-size:13px;color:var(--muted);margin:10px 0 0">Prefer the main store? <a href="https://sp-bazar.netlify.app/#/checkout">Checkout on sp-bazar.netlify.app</a></p></aside></div><div id="checkoutBox" style="margin-top:22px"></div>';
  $$('[data-remove]').forEach(function(b){ b.addEventListener('click', function(){ var cc=getCart(); delete cc[b.getAttribute('data-remove')]; setCart(cc); renderCart(); }); });
  $$('[data-inc]').forEach(function(b){ b.addEventListener('click', function(){ var cc=getCart(), k=b.getAttribute('data-inc'); cc[k].qty++; setCart(cc); renderCart(); }); });
  $$('[data-dec]').forEach(function(b){ b.addEventListener('click', function(){ var cc=getCart(), k=b.getAttribute('data-dec'); cc[k].qty--; if(cc[k].qty<=0) delete cc[k]; setCart(cc); renderCart(); }); });
  var cb=$('#checkoutBtn'); if(cb) cb.addEventListener('click', function(){ showCheckout(total, fee); });
}
function showCheckout(total, fee){
  var u=getUser();
  if(!u){ localStorage.setItem('spbazar_next','/cart/'); location.href='/account/?next='+encodeURIComponent('/cart/'); return; }
  var box=$('#checkoutBox');
  box.innerHTML='<div class="form-card"><h3>Checkout — Billing &amp; Delivery</h3><p style="color:var(--muted);font-size:14px">Ordering as <b>'+u.name+'</b> ('+u.phone+'). Placing the order opens WhatsApp with your order details ready — press Send and the order reaches SP Bazar right away.</p><form id="checkoutForm"><div class="f-grid"><div class="f-field"><label>Full Name *</label><input id="coName" required value="'+u.name+'" /></div><div class="f-field"><label>Phone *</label><input id="coPhone" required value="'+u.phone+'" inputmode="tel" /></div><div class="f-field full"><label>Full Address *</label><input id="coAddress" required placeholder="House, road, area" /></div><div class="f-field"><label>District *</label><input id="coDistrict" required value="Dhaka" /></div><div class="f-field"><label>Payment</label><select id="coPay"><option>Cash on Delivery</option><option>bKash</option><option>Nagad</option></select></div><div class="f-field full"><label>Transaction ID (bKash / Nagad only)</label><input id="coTrx" placeholder="Required for bKash / Nagad" /></div></div><button class="btn btn-solid" type="submit" style="margin-top:16px">Place Order — '+tk(total+fee)+'</button></form><div id="coDone"></div></div>';
  $('#checkoutForm').addEventListener('submit', function(ev){
    ev.preventDefault();
    var phone=$('#coPhone').value.trim().replace(/^880/, '0');
    if(!/^01[3-9]\d{8}$/.test(phone)){ alert('Please enter a valid 11-digit Bangladeshi mobile number (01XXXXXXXXX).'); return; }
    var pay=$('#coPay').value, trx=$('#coTrx').value.trim();
    if(pay!=='Cash on Delivery' && !trx){ alert('Please enter your bKash / Nagad transaction ID.'); return; }
    var c=getCart(), items=[], sub=0;
    Object.keys(c).forEach(function(k){ var it=c[k], p=prod(it.pid); if(!p) return; var v=p.variants[it.vi]; items.push({name:p.name, variant:v[0], qty:it.qty, price:v[1]}); sub+=v[1]*it.qty; });
    var o={id:'SPB-'+Math.floor(100000+Math.random()*900000), date:new Date().toLocaleString(), name:$('#coName').value.trim(), phone:phone, address:$('#coAddress').value.trim(), district:$('#coDistrict').value.trim(), items:items, subtotal:sub, fee:fee, total:sub+fee, pay:pay, trx:trx};
    var orders=getOrders(); orders.push(o); localStorage.setItem('spbazar_orders', JSON.stringify(orders));
    var lines=['New Order — SP Bazar','Order ID: '+o.id,'Date: '+o.date,'','Name: '+o.name,'Phone: '+o.phone,'Address: '+o.address+', '+o.district,'','Items:']; items.forEach(function(i){ lines.push('- '+i.name+' ('+i.variant+') x '+i.qty+' = '+tk(i.price*i.qty)); }); lines.push('','Subtotal: '+tk(sub),'Delivery: '+(fee===0?'Free':tk(fee)),'Total: '+tk(o.total),'Payment: '+pay+(trx?' (Transaction ID: '+trx+')':''));
    var wa='https://wa.me/'+WA+'?text='+encodeURIComponent(lines.join('\n'));
    var mail='mailto:'+EMAIL+'?subject='+encodeURIComponent('New Order '+o.id+' — SP Bazar')+'&body='+encodeURIComponent(lines.join('\n'));
    setCart({});
    $('#coDone').innerHTML='<div class="pay-note show" style="margin-top:16px"><b>Order placed: '+o.id+'</b><br/>Your order details are ready to send on WhatsApp — press Send and SP Bazar will call you to confirm.</div><p style="margin-top:12px"><a class="btn btn-solid" href="'+wa+'" target="_blank" rel="noopener">Send Order on WhatsApp</a> <a class="btn btn-line" href="'+mail+'">Email Order</a></p><p style="font-size:13.5px;color:var(--muted)">Track it any time on the <a href="/track-order/">Track Order</a> page with order ID '+o.id+' and your phone number.</p>';
    window.open(wa, '_blank');
    syncBadges();
  });
}
function initAccount(){
  var wrap=$('#accountWrap'); if(!wrap) return;
  var u=getUser();
  var next=new URLSearchParams(location.search).get('next')||localStorage.getItem('spbazar_next')||'';
  if(u){
    var my=getOrders().filter(function(o){ return o.phone===u.phone; });
    wrap.innerHTML='<div class="page-hero"><h1>My Account</h1><p>Welcome back, '+u.name+'</p></div><div class="cart-layout"><div class="form-card"><h3>My Orders</h3>'+(my.length?my.map(function(o){ return '<div class="order-row"><span><b>'+o.id+'</b><br/><span style="color:var(--muted);font-size:13.5px">'+o.items.length+' item(s) • '+o.pay+'</span></span><b>'+tk(o.total)+'</b><span class="pill">Confirmed</span></div>'; }).join(''):'<p style="color:var(--muted)">You have not placed any order yet in this browser.</p><p><a class="btn btn-solid" href="/shop/">Start Shopping</a></p>')+'</div><aside class="summary"><h3>Profile</h3><div class="sum-row"><span>Name</span><span>'+u.name+'</span></div><div class="sum-row"><span>Phone</span><span>'+u.phone+'</span></div><button class="btn btn-line" id="logoutBtn">Sign Out</button></aside></div>';
    var lo=$('#logoutBtn'); if(lo) lo.addEventListener('click', function(){ setUser(null); location.reload(); });
    return;
  }
  wrap.innerHTML='<div class="auth-card"><h1>Welcome to SP Bazar</h1><p class="sub">Sign in to see your orders, or create a new account.</p>'+(next?'<div class="pay-note show" style="margin:0 0 18px"><b>Sign in to finish your order.</b> <span class="bn">অর্ডার করতে সাইন ইন আবশ্যক</span> — after signing in you will go straight to checkout, and your cart stays exactly as it is.</div>':'')+'<div class="auth-tabs"><button class="on" id="tabLogin">Sign In</button><button id="tabRegister">Register</button></div><form id="loginForm"><div class="f-field"><label for="liPhone">Phone Number</label><input id="liPhone" required placeholder="01XXXXXXXXX" inputmode="tel" /></div><div class="f-field"><label for="liPass">Password</label><input id="liPass" type="password" required placeholder="Your password" /></div><button class="btn btn-solid" type="submit">Sign In</button></form><form id="registerForm" style="display:none"><div class="f-field"><label for="rgName">Full Name</label><input id="rgName" required placeholder="Your name" /></div><div class="f-field"><label for="rgPhone">Phone Number</label><input id="rgPhone" required placeholder="01XXXXXXXXX" inputmode="tel" /></div><div class="f-field"><label for="rgPass">Password</label><input id="rgPass" type="password" required placeholder="Choose a password" /></div><button class="btn btn-solid" type="submit">Create Account</button></form><p style="font-size:13px;color:var(--muted);text-align:center;margin:16px 0 0">Demo sign-in for this preview store — your account works in this browser. The full account system lives on the main store at sp-bazar.netlify.app.</p></div>';
  var tl=$('#tabLogin'), tr=$('#tabRegister'), lf=$('#loginForm'), rf=$('#registerForm');
  tl.addEventListener('click', function(){ tl.classList.add('on'); tr.classList.remove('on'); lf.style.display=''; rf.style.display='none'; });
  tr.addEventListener('click', function(){ tr.classList.add('on'); tl.classList.remove('on'); rf.style.display=''; lf.style.display='none'; });
  function done(name, phone){ phone=phone.trim().replace(/^880/,'0'); if(!/^01[3-9]\d{8}$/.test(phone)){ alert('Please enter a valid 11-digit Bangladeshi mobile number (01XXXXXXXXX).'); return; } setUser({name:name.trim(), phone:phone}); localStorage.removeItem('spbazar_next'); location.href=next||'/account/'; }
  lf.addEventListener('submit', function(ev){ ev.preventDefault(); done('SP Bazar Customer', $('#liPhone').value); });
  rf.addEventListener('submit', function(ev){ ev.preventDefault(); done($('#rgName').value, $('#rgPhone').value); });
}
