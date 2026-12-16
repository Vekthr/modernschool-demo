const products=[
{id:1,name:'Calculator științific',category:'Electronice',description:'Matematică, fizică, chimie',price:64.99,emoji:'<svg viewBox="0 0 100 100" aria-hidden="true" width="100" height="100"><rect x="25" y="8" width="50" height="84" rx="8" fill="none" stroke="#c6ff3d" stroke-width="4"/><rect x="33" y="17" width="34" height="18" rx="3" fill="none" stroke="#c6ff3d" stroke-width="4"/><path d="M35 49h2M49 49h2M63 49h2M35 63h2M49 63h2M63 63h2M35 77h2M49 77h2M63 77h2" fill="none" stroke="#c6ff3d" stroke-width="5" stroke-linecap="round"/></svg>',tag:'POPULAR'},
{id:2,name:'Stick USB 64 GB',category:'Electronice',description:'Salvarea temelor',price:34.99,emoji:'<svg viewBox="0 0 100 100" aria-hidden="true" width="100" height="100"><rect x="30" y="36" width="40" height="56" rx="8" fill="none" stroke="#22d3ee" stroke-width="4"/><rect x="37" y="10" width="26" height="26" fill="none" stroke="#22d3ee" stroke-width="4"/><path d="M45 20v5M55 20v5" fill="none" stroke="#22d3ee" stroke-width="4"/></svg>',tag:'RECOMANDAT'},
{id:3,name:'Tabletă 10”',category:'Electronice',description:'Lecții online, cărți digitale',price:849.99,emoji:'<svg viewBox="0 0 100 100" aria-hidden="true" width="100" height="100"><rect x="8" y="20" width="84" height="60" rx="8" fill="none" stroke="#ff6b9d" stroke-width="4"/><rect x="18" y="28" width="64" height="44" fill="none" stroke="#ff6b9d" stroke-width="4"/></svg>',tag:'PREFERAT'},
{id:4,name:'Căști wireless',category:'Electronice',description:'Muzică fără fire',price:149.99,emoji:'<svg viewBox="0 0 100 100" aria-hidden="true" width="100" height="100"><path d="M18 62V50a32 32 0 0 1 64 0v12" fill="none" stroke="#ffb800" stroke-width="4"/><rect x="12" y="56" width="18" height="30" rx="8" fill="none" stroke="#ffb800" stroke-width="4"/><rect x="70" y="56" width="18" height="30" rx="8" fill="none" stroke="#ffb800" stroke-width="4"/></svg>',tag:'COLORAT'},
{id:5,name:'Ceas inteligent',category:'Electronice',description:'Oră, pași, notificări',price:249.99,emoji:'<svg viewBox="0 0 100 100" aria-hidden="true" width="100" height="100"><rect x="25" y="27" width="50" height="46" rx="14" fill="none" stroke="#c6ff3d" stroke-width="4"/><path d="M35 27l4-20h22l4 20M35 73l4 20h22l4-20M50 38v13h11" fill="none" stroke="#c6ff3d" stroke-width="4" stroke-linejoin="round"/></svg>',tag:'NOU'}
];
let cart=[];
const grid=document.getElementById('productGrid'), searchInput=document.getElementById('searchInput'), sortSelect=document.getElementById('sortSelect');
const money=n=>n.toLocaleString('ro-RO',{style:'currency',currency:'RON'});
function renderProducts(){
 let list=products.filter(p=>(activeCategory==='Toate'||p.category===activeCategory)&&(p.name+' '+p.description+' '+p.category).toLowerCase().includes(searchInput.value.toLowerCase()));
 if(sortSelect.value==='low')list.sort((a,b)=>a.price-b.price);
 if(sortSelect.value==='high')list.sort((a,b)=>b.price-a.price);
 if(sortSelect.value==='name')list.sort((a,b)=>a.name.localeCompare(b.name,'ro'));
 grid.innerHTML=list.map(p=>`<article class="product"><div class="product-art"><span class="tag">${p.tag}</span>${p.emoji}</div><div class="product-info"><span class="category-name">${p.category}</span><h3>${p.name}</h3><p>${p.description}</p><div class="price-row"><span class="price">${money(p.price)}</span><button class="add" data-add="${p.id}">＋ Adaugă</button></div></div></article>`).join('');
 document.getElementById('emptyState').hidden=list.length>0;
}
let activeCategory='Toate';
document.querySelectorAll('.category').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.category').forEach(b=>b.classList.remove('active'));btn.classList.add('active');activeCategory=btn.dataset.category;renderProducts()}));
searchInput.addEventListener('input',renderProducts);sortSelect.addEventListener('change',renderProducts);
document.getElementById('searchForm').addEventListener('submit',e=>{e.preventDefault();document.getElementById('produse').scrollIntoView({behavior:'smooth'})});
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1900)}
grid.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;const id=Number(b.dataset.add),found=cart.find(x=>x.id===id);if(found)found.qty++;else cart.push({id,qty:1});renderCart();toast('Produs adăugat în coș!')});
function renderCart(){
 const count=cart.reduce((s,x)=>s+x.qty,0),total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
 document.getElementById('cartCount').textContent=count;document.getElementById('cartTotal').textContent=money(total);
 const box=document.getElementById('cartItems');
 box.innerHTML=cart.length?cart.map(x=>{const p=products.find(z=>z.id===x.id);const cartEmoji=p.emoji.replace('width="100" height="100"','width="40" height="40"');return `<div class="cart-line"><div class="cart-emoji">${cartEmoji}</div><div><strong>${p.name}</strong><small>${money(p.price)} / buc.</small><div class="qty"><button data-qty="${p.id}" data-change="-1">−</button>${x.qty}<button data-qty="${p.id}" data-change="1">＋</button></div></div><b>${money(p.price*x.qty)}</b></div>`}).join(''):'<p class="empty-cart">Coșul tău este gol 🛒<small>Adaugă primul produs!</small></p>';
}
document.getElementById('cartItems').addEventListener('click',e=>{const b=e.target.closest('[data-qty]');if(!b)return;const item=cart.find(x=>x.id===Number(b.dataset.qty));item.qty+=Number(b.dataset.change);if(item.qty<=0)cart=cart.filter(x=>x!==item);renderCart()});
const drawer=document.getElementById('drawer'),shade=document.getElementById('shade');
function openCart(){drawer.classList.add('show');shade.classList.add('show')}function closeCart(){drawer.classList.remove('show');shade.classList.remove('show')}
document.getElementById('openCart').onclick=openCart;document.getElementById('closeCart').onclick=closeCart;shade.onclick=closeCart;
document.getElementById('checkout').onclick=()=>toast(cart.length?'Comanda demo este pregătită!':'Coșul este gol.');
renderProducts();renderCart();