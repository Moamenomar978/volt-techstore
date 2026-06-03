const PRODUCTS=[
  {id:1,cat:'laptops',emoji:'💻',nameAr:'MacBook Ultra Pro M4',nameEn:'MacBook Ultra Pro M4',subAr:'معالج M4 · 16GB · 512GB SSD',subEn:'M4 Chip · 16GB · 512GB SSD',priceAr:'12,999 ر.س',priceEn:'$3,499',priceNum:3499,oldAr:'15,499 ر.س',oldEn:'$4,199',rating:4.9,reviews:312,badges:['sale'],featured:true},
  {id:2,cat:'phones',emoji:'📱',nameAr:'iPhone 16 Pro Max',nameEn:'iPhone 16 Pro Max',subAr:'شاشة 6.9" · كاميرا 50MP · A18 Pro',subEn:'6.9" Display · 50MP · A18 Pro',priceAr:'5,299 ر.س',priceEn:'$1,429',priceNum:1429,oldAr:'',oldEn:'',rating:4.9,reviews:892,badges:['new'],featured:true},
  {id:3,cat:'phones',emoji:'📲',nameAr:'Samsung Galaxy S25 Ultra',nameEn:'Galaxy S25 Ultra',subAr:'Snapdragon 8 Elite · 200MP',subEn:'Snapdragon 8 Elite · 200MP',priceAr:'4,799 ر.س',priceEn:'$1,299',priceNum:1299,oldAr:'5,299 ر.س',oldEn:'$1,429',rating:4.8,reviews:654,badges:['sale'],featured:false},
  {id:4,cat:'phones',emoji:'📳',nameAr:'Google Pixel 9 Pro',nameEn:'Google Pixel 9 Pro',subAr:'كاميرا AI · 7 سنوات تحديثات',subEn:'AI Camera · 7 Years Updates',priceAr:'3,299 ر.س',priceEn:'$899',priceNum:899,oldAr:'',oldEn:'',rating:4.7,reviews:287,badges:[],featured:false},
  {id:5,cat:'audio',emoji:'🎧',nameAr:'Sony WH-1000XM6',nameEn:'Sony WH-1000XM6',subAr:'إلغاء ضوضاء · Hi-Res · 40 ساعة',subEn:'Noise Cancelling · Hi-Res · 40hr',priceAr:'1,299 ر.س',priceEn:'$349',priceNum:349,oldAr:'1,599 ر.س',oldEn:'$429',rating:4.8,reviews:1201,badges:['hot','sale'],featured:true},
  {id:6,cat:'audio',emoji:'🎵',nameAr:'AirPods Pro 3',nameEn:'AirPods Pro 3',subAr:'ANC · H3 Chip · ضد الماء',subEn:'ANC · H3 Chip · Water Resistant',priceAr:'1,099 ر.س',priceEn:'$299',priceNum:299,oldAr:'',oldEn:'',rating:4.7,reviews:2040,badges:['new'],featured:false},
  {id:7,cat:'audio',emoji:'🔊',nameAr:'JBL Boombox 4',nameEn:'JBL Boombox 4',subAr:'صوت 96dB · بطارية 32 ساعة',subEn:'96dB Sound · 32hr Battery',priceAr:'899 ر.س',priceEn:'$249',priceNum:249,oldAr:'1,099 ر.س',oldEn:'$299',rating:4.6,reviews:445,badges:['sale'],featured:false},
  {id:8,cat:'smart',emoji:'⌚',nameAr:'Apple Watch Ultra 3',nameEn:'Apple Watch Ultra 3',subAr:'تيتانيوم · GPS · بطارية 72 ساعة',subEn:'Titanium · GPS · 72hr Battery',priceAr:'3,999 ر.س',priceEn:'$1,079',priceNum:1079,oldAr:'',oldEn:'',rating:4.9,reviews:523,badges:['new'],featured:true},
  {id:9,cat:'smart',emoji:'🕐',nameAr:'Samsung Galaxy Watch 7 Pro',nameEn:'Galaxy Watch 7 Pro',subAr:'صحة متقدمة · 5 أيام بطارية',subEn:'Advanced Health · 5-day Battery',priceAr:'1,799 ر.س',priceEn:'$489',priceNum:489,oldAr:'2,099 ر.س',oldEn:'$569',rating:4.7,reviews:334,badges:['sale'],featured:false},
  {id:10,cat:'laptops',emoji:'🖥',nameAr:'Dell XPS 16 OLED',nameEn:'Dell XPS 16 OLED',subAr:'Intel Core Ultra 9 · 32GB · RTX 4070',subEn:'Core Ultra 9 · 32GB · RTX 4070',priceAr:'9,499 ر.س',priceEn:'$2,599',priceNum:2599,oldAr:'',oldEn:'',rating:4.8,reviews:211,badges:[],featured:false},
  {id:11,cat:'phones',emoji:'📱',nameAr:'OnePlus 13 Pro',nameEn:'OnePlus 13 Pro',subAr:'Hasselblad Camera · 100W Charge',subEn:'Hasselblad Camera · 100W Charge',priceAr:'2,799 ر.س',priceEn:'$759',priceNum:759,oldAr:'2,999 ر.س',oldEn:'$819',rating:4.6,reviews:189,badges:['sale'],featured:false},
  {id:12,cat:'smart',emoji:'⌛',nameAr:'Garmin Fenix 8 Solar',nameEn:'Garmin Fenix 8 Solar',subAr:'طاقة شمسية · GPS متعدد · 28 يوم',subEn:'Solar Power · Multi GPS · 28 days',priceAr:'3,499 ر.س',priceEn:'$949',priceNum:949,oldAr:'',oldEn:'',rating:4.8,reviews:276,badges:['new'],featured:false},
  {id:13,cat:'laptops',emoji:'💻',nameAr:'ASUS ROG Zephyrus G16',nameEn:'ASUS ROG Zephyrus G16',subAr:'RTX 4090 · i9 · QHD 240Hz',subEn:'RTX 4090 · i9 · QHD 240Hz',priceAr:'11,499 ر.س',priceEn:'$3,099',priceNum:3099,oldAr:'',oldEn:'',rating:4.8,reviews:167,badges:['hot'],featured:false},
];

let cart=[],currentCat='all',currentSort='featured',searchQuery='';

function getCatLabel(cat,lang){return({phones:{ar:'هواتف',en:'Phones'},laptops:{ar:'لابتوب',en:'Laptops'},audio:{ar:'صوتيات',en:'Audio'},smart:{ar:'ساعات',en:'Smartwatch'}}[cat]||{ar:cat,en:cat})[lang]}

function renderProducts(){
  const lang=document.documentElement.getAttribute('data-lang');
  let list=[...PRODUCTS];
  if(currentCat!=='all') list=list.filter(p=>p.cat===currentCat);
  if(searchQuery) list=list.filter(p=>p.nameAr.includes(searchQuery)||p.nameEn.toLowerCase().includes(searchQuery.toLowerCase()));
  if(currentSort==='price-asc') list.sort((a,b)=>a.priceNum-b.priceNum);
  else if(currentSort==='price-desc') list.sort((a,b)=>b.priceNum-a.priceNum);
  else if(currentSort==='rating') list.sort((a,b)=>b.rating-a.rating);
  else list.sort((a,b)=>(b.featured?1:0)-(a.featured?1:0));
  const grid=document.getElementById('productsGrid');
  if(!list.length){grid.innerHTML=`<div style="grid-column:1/-1;text-align:center;padding:4rem;color:var(--text3)"><div style="font-size:3rem;margin-bottom:1rem">🔍</div><div>${lang==='ar'?'لا توجد نتائج':'No results found'}</div></div>`;return}
  grid.innerHTML=list.map(p=>{
    const badges=p.badges.map(b=>b==='new'?`<span class="badge badge-new ar">جديد</span><span class="badge badge-new en">NEW</span>`:b==='sale'?`<span class="badge badge-sale ar">خصم</span><span class="badge badge-sale en">SALE</span>`:b==='hot'?`<span class="badge badge-hot">HOT 🔥</span>`:''  ).join('');
    const old=lang==='ar'?p.oldAr:p.oldEn;
    return`<div class="prod-card">
      <div class="prod-img">
        <div class="prod-img-bg"></div>
        <div class="prod-emoji">${p.emoji}</div>
        <div class="prod-badges">${badges}</div>
        <button class="prod-wish" onclick="toggleWish(this)">🤍</button>
      </div>
      <div class="prod-body">
        <div class="prod-cat ar">${getCatLabel(p.cat,'ar')}</div>
        <div class="prod-cat en">${getCatLabel(p.cat,'en')}</div>
        <div class="prod-name"><span class="ar">${p.nameAr}</span><span class="en">${p.nameEn}</span></div>
        <div class="prod-sub"><span class="ar">${p.subAr}</span><span class="en">${p.subEn}</span></div>
        <div class="prod-rating"><span class="stars">${'★'.repeat(Math.round(p.rating))}${'☆'.repeat(5-Math.round(p.rating))}</span><span class="rating-val">${p.rating} (${p.reviews.toLocaleString()})</span></div>
        <div class="prod-footer">
          <div><div class="prod-price"><span class="ar">${p.priceAr}</span><span class="en">${p.priceEn}</span></div>${old?`<div class="prod-price-old">${old}</div>`:''}</div>
          <button class="add-btn" onclick="addToCartById(${p.id})"><span>🛒</span><span class="ar">أضف</span><span class="en">Add</span></button>
        </div>
      </div>
    </div>`}).join('');
}

function addToCartById(id){
  const p=PRODUCTS.find(x=>x.id===id);if(!p)return;
  const ex=cart.find(x=>x.id===id);
  if(ex)ex.qty++;else cart.push({...p,qty:1});
  updateCart();
  const lang=document.documentElement.getAttribute('data-lang');
  showToast('✅ '+(lang==='ar'?'تمت الإضافة للسلة':'Added to cart'));
}
function removeFromCart(id){cart=cart.filter(x=>x.id!==id);updateCart()}
function changeQty(id,d){const i=cart.find(x=>x.id===id);if(!i)return;i.qty+=d;if(i.qty<=0)cart=cart.filter(x=>x.id!==id);updateCart()}

function updateCart(){
  const lang=document.documentElement.getAttribute('data-lang');
  const total=cart.reduce((s,i)=>s+i.priceNum*i.qty,0);
  const count=cart.reduce((s,i)=>s+i.qty,0);
  const cc=document.getElementById('cartCount');
  cc.textContent=count;cc.classList.toggle('show',count>0);
  const itemsEl=document.getElementById('cartItems');
  const footEl=document.getElementById('cartFoot');
  if(!cart.length){
    itemsEl.innerHTML=`<div class="cart-empty"><div class="e-icon">🛒</div><div style="font-size:.9rem">${lang==='ar'?'السلة فارغة':'Your cart is empty'}</div><div style="font-size:.78rem;margin-top:.3rem;color:var(--text3)">${lang==='ar'?'أضف منتجات للمتابعة':'Add products to continue'}</div></div>`;
    footEl.style.display='none';
  } else {
    itemsEl.innerHTML=cart.map(item=>`<div class="cart-item">
      <div class="ci-img">${item.emoji}</div>
      <div class="ci-info">
        <div class="ci-name">${lang==='ar'?item.nameAr:item.nameEn}</div>
        <div class="ci-price">${lang==='ar'?item.priceAr:item.priceEn}</div>
        <div class="ci-controls">
          <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
          <button class="ci-del" onclick="removeFromCart(${item.id})">🗑</button>
        </div>
      </div>
    </div>`).join('');
    footEl.style.display='block';
    const fmt='$'+total.toLocaleString();
    document.getElementById('cartSub').textContent=fmt;
    document.getElementById('cartTotalEl').textContent=fmt;
  }
}

function openCart(){document.getElementById('cartOverlay').classList.add('open');document.getElementById('cartDrawer').classList.add('open');document.body.style.overflow='hidden'}
function closeCart(){document.getElementById('cartOverlay').classList.remove('open');document.getElementById('cartDrawer').classList.remove('open');document.body.style.overflow=''}
function filterCat(cat,el){currentCat=cat;document.querySelectorAll('.cat-card').forEach(c=>c.classList.remove('active'));el.classList.add('active');renderProducts()}
function sortProducts(type,el){currentSort=type;document.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));el.classList.add('active');renderProducts()}
function filterProducts(){searchQuery=document.getElementById('searchInput').value;renderProducts()}
function toggleWish(btn){btn.classList.toggle('active');btn.textContent=btn.classList.contains('active')?'❤️':'🤍';const lang=document.documentElement.getAttribute('data-lang');showToast(btn.classList.contains('active')?(lang==='ar'?'❤️ أضيف للمفضلة':'❤️ Added to wishlist'):(lang==='ar'?'🤍 أزيل من المفضلة':'🤍 Removed from wishlist'))}
let toastTimer;
function showToast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2500)}
function toggleLang(){const html=document.documentElement;const isAr=html.getAttribute('data-lang')==='ar';html.setAttribute('data-lang',isAr?'en':'ar');html.setAttribute('dir',isAr?'ltr':'rtl');html.setAttribute('lang',isAr?'en':'ar');document.getElementById('searchInput').placeholder=isAr?'Search products...':'ابحث عن منتج...';updateCart();renderProducts()}
let secs=23*3600+59*60+59;
setInterval(()=>{secs=Math.max(0,secs-1);const h=String(Math.floor(secs/3600)).padStart(2,'0');const m=String(Math.floor((secs%3600)/60)).padStart(2,'0');const s=String(secs%60).padStart(2,'0');const el=document.getElementById('countdown');if(el)el.textContent=h+':'+m+':'+s},1000);
const revObs=new IntersectionObserver(entries=>entries.forEach((e,i)=>{if(e.isIntersecting)setTimeout(()=>e.target.classList.add('in'),i*80)}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>revObs.observe(el));
renderProducts();updateCart();
