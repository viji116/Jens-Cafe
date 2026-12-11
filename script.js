const MENU=[
{id:1,f:'signature-espresso',c:'Coffee',n:'Signature Espresso',d:'Rich, bold and perfectly balanced double shot.',p:120,e:'☕'},
{id:2,f:'vanilla-latte',c:'Coffee',n:'Vanilla Latte',d:'Smooth espresso with steamed milk and vanilla.',p:180,e:'🥛'},
{id:3,f:'cappuccino',c:'Coffee',n:'Cappuccino',d:'Classic espresso with velvety foam.',p:160,e:'☕'},
{id:4,f:'caramel-macchiato',c:'Coffee',n:'Caramel Macchiato',d:'Espresso, milk and a drizzle of caramel.',p:210,e:'🍮'},
{id:5,f:'mocha',c:'Coffee',n:'Mocha',d:'Espresso with rich chocolate and steamed milk.',p:200,e:'🍫'},
{id:6,f:'cold-brew',c:'Coffee',n:'Cold Brew',d:'Steeped for 16 hours and served over ice.',p:190,e:'🧊'},
{id:7,f:'artisan-croissant',c:'Pastries',n:'Artisan Croissant',d:'Flaky, buttery and baked fresh every morning.',p:130,e:'🥐'},
{id:8,f:'chocolate-croissant',c:'Pastries',n:'Chocolate Croissant',d:'Golden layers filled with dark chocolate.',p:150,e:'🥐'},
{id:9,f:'blueberry-muffin',c:'Pastries',n:'Blueberry Muffin',d:'Soft and moist, packed with juicy blueberries.',p:140,e:'🧁'},
{id:10,f:'cinnamon-roll',c:'Pastries',n:'Cinnamon Roll',d:'Warm, gooey and topped with cream cheese icing.',p:160,e:'🍥'},
{id:11,f:'almond-biscotti',c:'Pastries',n:'Almond Biscotti',d:'Crisp and crunchy, made for dipping in coffee.',p:100,e:'🍪'},
{id:12,f:'avocado-toast',c:'Food',n:'Avocado Toast',d:'Sourdough with smashed avocado and cherry tomatoes.',p:280,e:'🥑'},
{id:13,f:'breakfast-sandwich',c:'Food',n:'Breakfast Sandwich',d:'Egg, cheese and toasted bun, served hot.',p:250,e:'🥪'},
{id:14,f:'yogurt-parfait',c:'Food',n:'Yogurt Parfait',d:'Greek yogurt layered with granola and fresh berries.',p:180,e:'🍓'},
{id:15,f:'bagel-cream-cheese',c:'Food',n:'Bagel & Cream Cheese',d:'Toasted bagel with a thick spread of cream cheese.',p:170,e:'🥯'},
{id:16,f:'matcha-latte',c:'Tea & Drinks',n:'Matcha Latte',d:'Earthy ceremonial matcha with steamed milk.',p:210,e:'🍵'},
{id:17,f:'chai-tea-latte',c:'Tea & Drinks',n:'Chai Tea Latte',d:'Spiced masala tea with frothy milk.',p:170,e:'🍵'},
{id:18,f:'hot-chocolate',c:'Tea & Drinks',n:'Hot Chocolate',d:'Thick, creamy cocoa topped with whipped cream.',p:190,e:'☕'},
{id:19,f:'iced-tea',c:'Tea & Drinks',n:'Iced Tea',d:'Refreshing black tea with lemon over ice.',p:110,e:'🍹'}];
const FEATURED={1:"Popular",2:"New",12:"Chef\u2019s Pick"};
const CATS=['All Items','Coffee','Pastries','Food','Tea & Drinks'];
let next=null,user=null,users={},cart={},cat='All Items',mode='login',payMode='card',lastTotal=0;
const $=id=>document.getElementById(id),inr=n=>'₹'+n.toLocaleString('en-IN');
const count=()=>Object.values(cart).reduce((a,b)=>a+b,0);
const sub=()=>Object.entries(cart).reduce((s,[id,q])=>s+MENU.find(m=>m.id==id).p*q,0);
const tax=()=>Math.round(sub()*.05);

function nav(t){if(t==='home'||t==='menu')return go(t);go('home');setTimeout(()=>$(t).scrollIntoView({behavior:'smooth'}),60)}
function go(v){
  if(!user&&!['home','login','menu','cart','article'].includes(v)){next=v;v='login'}
  if((v==='cart'||v==='pay')&&!count()&&v!=='done'){if(v==='pay')v='cart'}
  document.querySelectorAll('.view').forEach(e=>e.classList.toggle('on',e.id==='v-'+v));
  $('outBtn').hidden=$('who').hidden=!user;$('loginBtn').hidden=$('signBtn').hidden=!!user;
  document.body.classList.toggle('home',v==='home');
  document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===v));
  if(v==='cart')renderCart(); if(v==='pay')renderPay(); if(v==='menu')renderMenu();
  refresh(v); window.scrollTo(0,0);
  try{location.hash=v}catch(e){}
}
function refresh(v){
  $('cnt').textContent=count();
  $('who').textContent=user?user.name:'';
  const show=count()&&v==='menu';
  $('sbar').classList.toggle('on',!!show);
  $('sinfo').textContent=count()+' item'+(count()>1?'s':'')+' · '+inr(sub());
}
/* auth */
function setMode(m){mode=m;const s=m==='signup';
  $('authTitle').textContent=s?'Create account':'Log in';$('authBtn').textContent=s?'Sign up':'Log in';
  $('nameWrap').hidden=!s;$('authSwap').textContent=s?'Have an account?':'New here?';
  $('authToggle').textContent=s?'Log in':'Create an account';$('authErr').textContent=''}
$('authToggle').onclick=()=>setMode(mode==='login'?'signup':'login');
$('authForm').onsubmit=e=>{e.preventDefault();
  const em=$('em').value.trim().toLowerCase(),pw=$('pw').value,nm=$('nm').value.trim(),er=$('authErr');
  if(!/^\S+@\S+\.\S+$/.test(em))return er.textContent='Enter a valid email address.';
  if(pw.length<6)return er.textContent='Password must be at least 6 characters.';
  if(mode==='signup'){
    if(!nm)return er.textContent='Enter your name.';
    if(users[em])return er.textContent='That email already has an account. Log in instead.';
    users[em]={name:nm,pw};
  }else{
    if(!users[em]||users[em].pw!==pw)return er.textContent='Email or password is incorrect. New here? Create an account.';
  }
  user={email:em,name:users[em].name};$('pw').value='';er.textContent='';const t=next||'home';next=null;go(t)};
function logout(){user=null;cart={};next=null;setMode('login');go('home')}
const POSTS=[{t:'The Art of a Perfect Morning Coffee',c:'Coffee Guide',r:3,d:'A great day often starts with a great cup. Here is how we think about the first coffee of the morning.',b:['Start with good beans and fresh water. Coffee is mostly water, so clean, fresh water makes a real difference to the final cup.', 'Grind just before brewing, measure your coffee instead of guessing, and give yourself a few quiet minutes to enjoy it. Rushing a good cup is a waste of good beans.', 'At Jen’s Cafe we pull every shot with care, so your morning starts with something worth slowing down for.']},
{t:'Freshly Baked Happiness',c:'Bakery',r:2,d:'Warm croissants, soft muffins and cinnamon rolls: the little joys that come out of our oven.',b:['There is nothing quite like the smell of pastry baking in the morning. Our croissants, muffins and rolls are made to be eaten warm, fresh and without hurry.', 'Pair a buttery croissant with a cappuccino, or a blueberry muffin with a cold brew. Whatever you pick, we bake it so that the first bite feels like a small celebration.']},
{t:'More Than Coffee: A Place to Connect',c:'Community',r:2,d:'Why a neighbourhood cafe is about people as much as it is about the cup.',b:['Great coffee is only part of the story. We want Jen’s Cafe to be the place where friends catch up, families take a break and remote workers find a comfortable corner.', 'From live music nights to coffee workshops, every event is a chance to meet someone new over a good drink. Come in as a guest and leave as part of the community.']},
{t:'Hot Coffee or Iced Coffee?',c:'Coffee Guide',r:3,d:'Both have their moments. Here is how to choose the right one for your mood.',b:['Hot coffee is comforting and brings out deep, roasted flavours. It is perfect for slow mornings, rainy afternoons and long conversations.', 'Iced coffee, like our cold brew, is smooth, refreshing and naturally less bitter because it is steeped slowly in cold water. It suits warm days and busy schedules.', 'Cannot decide? Ask us. We are always happy to help you find your cup.']},
{t:'Your Little Escape from a Busy Day',c:'Lifestyle',r:2,d:'Sometimes ten quiet minutes and a good drink are all you need.',b:['Busy days rarely leave space for ourselves. A short break with a warm drink and a comfortable seat can reset your whole afternoon.', 'Pick a table, put your phone away for a while and enjoy the moment. Jen’s Cafe is here whenever you need a calm pause in the middle of the rush.']},
{t:'The Perfect Pair: Coffee & Chocolate',c:'Pairings',r:2,d:'Two classics that were made for each other, and how to enjoy them together.',b:['Coffee and chocolate share deep, roasted, slightly bitter notes, which is why they work so well together. A mocha is the easiest way to enjoy both in one cup.', 'For a simple treat, try a chocolate croissant with a cappuccino, or finish a cold brew with something rich and dark. Sweet and bitter balance each other beautifully.']}];
const CAM='<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.5"/></svg>';
function bimg(i,lg){return `<div class="bpic${lg?' lg':''}"><span class="bph">${CAM}<small>Add image: images/blog/post-${i+1}.jpg</small></span><img src="images/blog/post-${i+1}.png" alt="${POSTS[i].t}" loading="lazy" onerror="imgFb(this)"></div>`}
function renderBlog(){$('blogGrid').innerHTML=POSTS.map((p,i)=>`<article class="bc">${bimg(i)}<div class="bb"><span class="bcat">${p.c}</span><h3>${p.t}</h3><p>${p.d}</p><div class="bf"><span class="rt">${p.r} min read</span><button class="btn ghost rm" onclick="openPost(${i})" aria-label="Read more: ${p.t}">Read More</button></div></div></article>`).join('')}
function openPost(i){const p=POSTS[i];$('art').innerHTML=bimg(i,1)+`<p class="bcat">${p.c} \u00b7 ${p.r} min read</p><h2>${p.t}</h2>`+p.b.map(x=>`<p>${x}</p>`).join('')+`<p class="aft"><button class="btn" onclick="go('menu')">Order your coffee</button><button class="btn ghost" onclick="nav('blog')">\u2190 More stories</button></p>`;go('article')}
/* menu */
function imgFb(el){const ex=['png','jpg','jpeg','webp'];const i=(+el.dataset.i||0)+1;if(i<ex.length){el.dataset.i=i;el.src=el.src.replace(/\.\w+$/,'.'+ex[i])}else el.remove()}
function card(m,badge){
  return `<article class="mc"><div class="pic">${badge?`<span class="badge">${badge}</span>`:''}<span class="emo" aria-hidden="true">${m.e}</span><img src="images/menu/${encodeURIComponent(m.n)}.png" alt="Photo of ${m.n}" loading="lazy" onerror="imgFb(this)"></div>
  <div class="mb"><div class="mt"><h3>${m.n}</h3><span class="price">${inr(m.p)}</span></div><p>${m.d}</p>${ctl(m.id)}</div></article>`}
function renderMenu(){
  $('featured').innerHTML=Object.entries(FEATURED).map(([id,b])=>card(MENU.find(m=>m.id==id),b)).join('');
  $('chips').innerHTML=CATS.map(c=>`<button class="chip ${c===cat?'on':''}" onclick="cat='${c}';renderMenu()">${c}</button>`).join('');
  $('grid').innerHTML=MENU.filter(m=>cat==='All Items'||m.c===cat).map(m=>card(m)).join('');
}
function ctl(id){const q=cart[id]||0;
  return q?`<div class="qty"><button aria-label="Remove one" onclick="chg(${id},-1)">−</button><b>${q}</b><button aria-label="Add one" onclick="chg(${id},1)">+</button></div>`
  :`<button class="btn addbtn" onclick="chg(${id},1)">Add to Cart 🛒</button>`}
function chg(id,d){const q=(cart[id]||0)+d;if(q<=0)delete cart[id];else cart[id]=Math.min(q,20);
  const v=document.querySelector('.view.on').id.slice(2);
  if(v==='menu')renderMenu();if(v==='cart')renderCart();refresh(v);if(v==='cart'&&!count())renderCart()}
/* cart */
function sumHtml(btn){return `<div><span>Subtotal</span><span>${inr(sub())}</span></div><div><span>GST (5%)</span><span>${inr(tax())}</span></div>
 <div class="tot"><span>Total</span><span>${inr(sub()+tax())}</span></div>${btn||''}`}
function renderCart(){
  const first=user?user.name.split(' ')[0]:'';
  const two=$('cartList').parentElement;
  $('cartTitle').textContent=first?first+'\u2019s cart':'Your cart';
  $('cartSub').textContent=count()?'':'How about a coffee?';
  if(!count()){
    two.classList.add('one');
    $('cartSum').style.display='none';
    $('cartList').innerHTML='<div class="empty"><b>'+(first?first+', your':'Your')+' cart feels empty.</b><br><br><button class="btn" onclick="go(\'menu\')">Browse the menu</button></div>';
    $('cartSum').innerHTML='';
    return;
  }
  two.classList.remove('one');
  $('cartSum').style.display='';
  $('cartList').innerHTML=Object.entries(cart).map(([id,q])=>{const m=MENU.find(x=>x.id==id);
   return `<div class="line"><span style="font-size:1.8rem" aria-hidden="true">${m.e}</span><div class="nm"><b>${m.n}</b><br><span style="color:var(--muted)">${inr(m.p)} each</span></div>${ctl(m.id)}<b style="min-width:64px;text-align:right">${inr(m.p*q)}</b></div>`}).join('')
   +'<p style="margin:14px 0 0"><button class="link" onclick="go(\'menu\')">+ Add more items</button></p>';
  $('cartSum').innerHTML=sumHtml('<button class="btn" style="width:100%;margin-top:14px" onclick="go(\'pay\')">Continue to payment</button>');
}
/* payment */
function renderPay(){
  $('paySum').innerHTML='<h3 style="margin-bottom:8px">Order summary</h3>'+Object.entries(cart).map(([id,q])=>{const m=MENU.find(x=>x.id==id);return `<div><span>${q} × ${m.n}</span><span>${inr(m.p*q)}</span></div>`}).join('')+sumHtml();
  setPay(payMode);$('payErr').textContent='';
}
function setPay(m){payMode=m;document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',t.dataset.m===m));
  ['card','upi','cash'].forEach(k=>$('p-'+k).classList.toggle('on',k===m));
  $('payBtn').textContent=m==='cash'?'Place order · pay at counter':'Pay '+inr(sub()+tax())}
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>setPay(t.dataset.m));
$('cnum').oninput=e=>e.target.value=e.target.value.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim();
$('cexp').oninput=e=>{let v=e.target.value.replace(/\D/g,'').slice(0,4);e.target.value=v.length>2?v.slice(0,2)+'/'+v.slice(2):v};
function luhn(s){let t=0,d=false;for(let i=s.length-1;i>=0;i--){let n=+s[i];if(d){n*=2;if(n>9)n-=9}t+=n;d=!d}return t%10===0}
$('payForm').onsubmit=e=>{e.preventDefault();const er=$('payErr');er.textContent='';
  if(payMode==='card'){
    const num=$('cnum').value.replace(/\s/g,''),ex=$('cexp').value.match(/^(\d\d)\/(\d\d)$/),cv=$('ccvv').value;
    if(!$('cn').value.trim())return er.textContent='Enter the name on the card.';
    if(num.length<13||!luhn(num))return er.textContent='That card number isn\'t valid. Check the digits.';
    if(!ex||+ex[1]<1||+ex[1]>12)return er.textContent='Enter the expiry as MM/YY.';
    if((2000+ +ex[2])*12+ +ex[1]<new Date().getFullYear()*12+new Date().getMonth()+1)return er.textContent='This card has expired.';
    if(!/^\d{3,4}$/.test(cv))return er.textContent='Enter the 3 or 4 digit CVV.';
  }
  if(payMode==='upi'&&!/^[\w.\-]{2,}@[a-z]{2,}$/i.test($('upi').value.trim()))return er.textContent='Enter a valid UPI ID, like name@bank.';
  const b=$('payBtn');b.disabled=true;b.textContent='Processing…';
  setTimeout(()=>{b.disabled=false;confirmOrder()},1400)};
function confirmOrder(){
  const id='BT'+Math.floor(10000+Math.random()*90000);
  $('dName').textContent=user.name.split(' ')[0];$('dId').textContent='#'+id;
  $('dRcpt').innerHTML=Object.entries(cart).map(([i,q])=>{const m=MENU.find(x=>x.id==i);return `<div><span>${q} × ${m.n}</span><span>${inr(m.p*q)}</span></div>`}).join('')
   +sumHtml()+`<div style="color:var(--muted);margin-top:8px"><span>Payment</span><span>${{card:'Card (demo)',upi:'UPI (demo)',cash:'Pay at counter'}[payMode]}</span></div>`;
  ['cn','cnum','cexp','ccvv','upi'].forEach(k=>$(k).value='');
  cart={};go('done');
  const bar=$('bar'),sp=$('prog').children;bar.style.width='8%';
  setTimeout(()=>{bar.style.width='50%';sp[1].classList.add('d')},2500);
  setTimeout(()=>{bar.style.width='100%';sp[2].classList.add('d')},6000);
  [...sp].slice(1).forEach(s=>s.classList.remove('d'));
}
renderBlog();
go('home');