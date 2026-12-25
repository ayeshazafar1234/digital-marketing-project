'use strict';
const products=window.PRODUCTS;
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const format=n=>'Rs. '+n.toLocaleString('en-PK');
const storeKey='course-demo-cart';
let cart={};try{cart=JSON.parse(localStorage.getItem(storeKey)||'{}')}catch{}
let toastTimer;
function toast(msg){$('.toast').textContent=msg;$('.toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('.toast').classList.remove('show'),2200)}
function update(){Object.keys(cart).forEach(k=>{if(cart[k]<=0||!products[k])delete cart[k]});try{localStorage.setItem(storeKey,JSON.stringify(cart))}catch{};$('.count').textContent=Object.values(cart).reduce((s,n)=>s+n,0);$('#cartItems').innerHTML=Object.entries(cart).map(([i,n])=>{const [name,cat,price]=products[i];return '<div class="cart-line"><img src="assets/p'+(+i+1)+'.jpg" alt="'+name+'"><div><strong>'+name+'</strong><br><small>'+format(price)+'</small></div><div class="quantity"><button data-dec="'+i+'" aria-label="Decrease quantity">−</button><span>'+n+'</span><button data-inc="'+i+'" aria-label="Increase quantity">+</button></div></div>'}).join('')||'<p>Your bag is empty. Explore the collection to add items.</p>';$('#subtotal').textContent=format(Object.entries(cart).reduce((s,[i,n])=>s+products[i][2]*n,0));$('#checkout').disabled=!Object.keys(cart).length;$('#checkoutStatus').textContent=''}
function add(i){cart[i]=(cart[i]||0)+1;update();toast(products[i][0]+' added to your bag')}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.add!==undefined)add(+b.dataset.add);if(b.dataset.inc!==undefined){const i=+b.dataset.inc;cart[i]=(cart[i]||0)+1;update()}if(b.dataset.dec!==undefined){cart[+b.dataset.dec]--;update()}if(b.dataset.filter){$$('.filter').forEach(f=>f.classList.toggle('selected',f===b));$$('.product').forEach(p=>p.hidden=b.dataset.filter!=='All'&&p.dataset.category!==b.dataset.filter)}if(b.dataset.detail!==undefined){const i=+b.dataset.detail,[name,cat,price,desc]=products[i];$('#detailContent').innerHTML='<img class="detail-image" src="assets/p'+(i+1)+'.jpg" alt="'+name+'"><small>'+cat+'</small><h2>'+name+'</h2><strong>'+format(price)+'</strong><p>'+desc+'</p><button class="primary wide" data-add="'+i+'">Add to bag</button>';$('#detail').showModal()}if(b.classList.contains('close'))b.closest('dialog').close();if(b.classList.contains('menu'))$('nav').classList.toggle('open')});
$$('nav a').forEach(a=>a.addEventListener('click',()=>$('nav').classList.remove('open')));
$('#bagBtn').addEventListener('click',()=>{update();$('#cart').showModal()});
$('#checkout').addEventListener('click',()=>{$('#checkoutStatus').textContent='Checkout preview only. No order or payment has been placed.'});
$('#contactForm').addEventListener('submit',e=>{e.preventDefault();$('#contactStatus').textContent='Enquiry preview ready. No message was sent.'});
$('#projectBtn').addEventListener('click',()=>{const imgs=$$('main img');const audit=[['Page title',document.title],['Meta description',$('meta[name=description]').content],['Primary heading',$('h1').textContent],['H1 tags',String($$('h1').length)],['Image alt text',imgs.filter(i=>i.alt.trim()).length+' / '+imgs.length+' images'],['Responsive viewport',$('meta[name=viewport]')?'Configured':'Missing']];$('#audit').replaceChildren(...audit.map(([k,v])=>{const d=document.createElement('div');const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=k;dd.textContent=v;d.append(dt,dd);return d}));$('#project').showModal()});
update();
