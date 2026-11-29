const products=[
  {id:1,name:'Sécateur à lame franche',category:'Outils',price:24.90,icon:'✂️',tag:'Le classique',art:'#e8ecdf'},
  {id:2,name:'Transplantoir en acier',category:'Outils',price:18.50,icon:'🪴',tag:'À planter',art:'#efe5d6'},
  {id:3,name:'Arrosoir de jardin — 5 L',category:'Arrosage',price:29.00,icon:'🚿',tag:'Bel essentiel',art:'#e0ebea'},
  {id:4,name:'Gants de jardinage',category:'Protection',price:14.90,icon:'🧤',tag:'Confort',art:'#eee4d8'},
  {id:5,name:'Petit râteau à main',category:'Outils',price:16.00,icon:'🪏',tag:'Précision',art:'#e8ecdf'},
  {id:6,name:'Pulvérisateur manuel',category:'Arrosage',price:21.50,icon:'💧',tag:'Douce brume',art:'#e0ebea'},
  {id:7,name:'Tablier de jardin',category:'Protection',price:32.00,icon:'👕',tag:'Au jardin',art:'#efe5d6'},
  {id:8,name:'Pelle à main',category:'Outils',price:19.90,icon:'🌱',tag:'Robuste',art:'#e8ecdf'}
];
let cart=[];
try{cart=JSON.parse(localStorage.getItem('mathilde-paysage-cart')||'[]')}catch{cart=[]}
const grid=document.querySelector('#productGrid');
const drawer=document.querySelector('#cartDrawer');
const overlay=document.querySelector('#overlay');
const euro=value=>new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(value);
function renderProducts(category='Tous'){
  const visible=category==='Tous'?products:products.filter(item=>item.category===category);
  document.querySelector('#productCount').textContent=`${visible.length} articles`;
  grid.innerHTML=visible.map(item=>`<article class="product-card"><div class="product-art" style="--art:${item.art}"><span class="product-tag">${item.tag}</span><span class="product-emoji" aria-hidden="true">${item.icon}</span></div><div class="product-info"><span class="product-category">${item.category}</span><h3>${item.name}</h3><div class="product-buy"><span class="product-price">${euro(item.price)}</span><button class="add-button" type="button" data-add="${item.id}" aria-label="Ajouter ${item.name} au panier">+</button></div></div></article>`).join('');
}
function saveCart(){localStorage.setItem('mathilde-paysage-cart',JSON.stringify(cart));renderCart()}
function renderCart(){
  const count=cart.reduce((sum,item)=>sum+item.quantity,0);
  document.querySelector('#cartCount').textContent=count;
  document.querySelector('#cartItems').innerHTML=cart.length?cart.map(item=>`<div class="cart-row"><div><h3>${item.name}</h3><small>${euro(item.price)} · ${item.category}</small></div><div class="cart-row-controls"><button data-change="-1" data-id="${item.id}" aria-label="Diminuer la quantité">−</button><span>${item.quantity}</span><button data-change="1" data-id="${item.id}" aria-label="Augmenter la quantité">+</button></div></div>`).join(''):'<p class="empty-cart">Votre panier est vide. Trouvez votre prochain essentiel dans la boutique.</p>';
  document.querySelector('#cartTotal').textContent=euro(cart.reduce((sum,item)=>sum+item.price*item.quantity,0));
}
function setCartOpen(open){drawer.classList.toggle('open',open);overlay.classList.toggle('open',open);drawer.setAttribute('aria-hidden',String(!open));document.body.classList.toggle('lock',open)}
document.querySelector('#filters').addEventListener('click',event=>{const button=event.target.closest('button[data-category]');if(!button)return;document.querySelectorAll('.filters button').forEach(item=>item.classList.remove('active'));button.classList.add('active');renderProducts(button.dataset.category)});
grid.addEventListener('click',event=>{const button=event.target.closest('[data-add]');if(!button)return;const product=products.find(item=>item.id===Number(button.dataset.add));const existing=cart.find(item=>item.id===product.id);existing?existing.quantity++:cart.push({...product,quantity:1});saveCart();setCartOpen(true)});
document.querySelector('#cartItems').addEventListener('click',event=>{const button=event.target.closest('[data-change]');if(!button)return;const item=cart.find(product=>product.id===Number(button.dataset.id));if(!item)return;item.quantity+=Number(button.dataset.change);if(item.quantity<1)cart=cart.filter(product=>product.id!==item.id);saveCart()});
document.querySelector('#openCart').addEventListener('click',()=>setCartOpen(true));document.querySelector('#closeCart').addEventListener('click',()=>setCartOpen(false));overlay.addEventListener('click',()=>setCartOpen(false));document.addEventListener('keydown',event=>{if(event.key==='Escape')setCartOpen(false)});
document.querySelector('#checkout').addEventListener('click',()=>{if(!cart.length){alert('Votre panier est vide.');return}const lines=cart.map(item=>`- ${item.name} × ${item.quantity} : ${euro(item.price*item.quantity)}`).join('\n');const total=euro(cart.reduce((sum,item)=>sum+item.price*item.quantity,0));const subject=encodeURIComponent('Commande — Mathilde Paysage');const body=encodeURIComponent(`Bonjour Mathilde,\n\nJe souhaite commander les articles suivants :\n${lines}\n\nTotal indicatif : ${total}\n\nMes coordonnées :\nNom :\nAdresse de livraison :\nTéléphone :\n\nMerci de me confirmer la disponibilité, les frais de livraison et les modalités de paiement.`);window.location.href=`mailto:?subject=${subject}&body=${body}`});
const menu=document.querySelector('.menu');const nav=document.querySelector('#navigation');menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(element=>revealObserver.observe(element));
renderProducts();renderCart();
