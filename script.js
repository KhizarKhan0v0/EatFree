const PRODUCTS = [
{id:1,name:"Classic Margherita",category:"Pizza",price:899,tag:"Bestseller",desc:"Fresh mozzarella, basil and our signature tomato sauce.",image:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80"},
{id:2,name:"Pepperoni Pizza",category:"Pizza",price:1199,tag:"Popular",desc:"Loaded with pepperoni, cheese and rich tomato flavour.",image:"https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=700&q=80"},
{id:3,name:"Zinger Burger",category:"Burgers",price:599,tag:"Fan favourite",desc:"Crispy chicken, fresh lettuce and our creamy house sauce.",image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80"},
{id:4,name:"Double Smash Burger",category:"Burgers",price:799,tag:"Must try",desc:"Two juicy patties, melted cheese and a toasted bun.",image:"https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=80"},
{id:5,name:"Chicken Biryani",category:"Biryani",price:450,tag:"Desi special",desc:"Aromatic basmati rice, tender chicken and traditional spices.",image:"https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=700&q=80"},
{id:6,name:"Special Beef Biryani",category:"Biryani",price:520,tag:"Full flavour",desc:"A hearty serving of fragrant rice and slow-cooked beef.",image:"https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=700&q=80"},
{id:7,name:"Club Sandwich",category:"Sandwiches",price:480,tag:"Fresh pick",desc:"Triple-layer goodness with chicken, egg and crisp veggies.",image:"https://images.unsplash.com/photo-1553909489-cd47e0ef937f?auto=format&fit=crop&w=700&q=80"},
{id:8,name:"Grilled Chicken Sandwich",category:"Sandwiches",price:550,tag:"Hot & fresh",desc:"Grilled chicken, cheese and a delicious toasted finish.",image:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=80"},
{id:9,name:"Chilled Cola",category:"Drinks",price:120,tag:"Cool down",desc:"An ice-cold classic to pair with your favourite meal.",image:"https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=700&q=80"},
{id:10,name:"Fresh Lemon Mint",category:"Drinks",price:180,tag:"Refreshing",desc:"Fresh lemon, mint and a perfectly chilled sip.",image:"https://images.unsplash.com/photo-1513558161293-c38c59b4c6b5?auto=format&fit=crop&w=700&q=80"},
{id:11,name:"Chicken Shawarma",category:"Shawarma",price:350,tag:"Street style",desc:"Juicy chicken, crunchy pickles and creamy garlic sauce.",image:"https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=700&q=80"},
{id:12,name:"Loaded Fries",category:"Sides",price:390,tag:"Snack time",desc:"Golden fries topped with cheese and our special sauce.",image:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=80"}
];
const WHATSAPP_NUMBER = "923017473517"; // Replace with restaurant WhatsApp number, country code + number, no + sign.
const money = n => "Rs. " + Number(n).toLocaleString("en-PK");
function getCart(){try{return JSON.parse(localStorage.getItem("superEatCart")||"[]")}catch{return []}}
function saveCart(cart){localStorage.setItem("superEatCart",JSON.stringify(cart));updateCartCount()}
function updateCartCount(){const count=getCart().reduce((s,x)=>s+x.qty,0);document.querySelectorAll("[data-cart-count]").forEach(el=>el.textContent=count)}
function addToCart(id){const cart=getCart(), item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart(cart);showToast("Added to your cart!")}
function showToast(msg){let t=document.getElementById("toast");if(!t)return;t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function headerNav(){const toggle=document.getElementById("menuToggle"),nav=document.getElementById("mainNav");if(toggle&&nav)toggle.addEventListener("click",()=>{let o=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(o));toggle.textContent=o?"✕":"☰"});nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")))}
function renderMenu(){
 const grid=document.getElementById("productGrid");if(!grid)return;
 let active="All";const search=document.getElementById("searchInput"),buttons=document.querySelectorAll(".filter");
 function draw(){const q=search.value.trim().toLowerCase();const list=PRODUCTS.filter(p=>(active==="All"||p.category===active)&&(p.name.toLowerCase().includes(q)||p.desc.toLowerCase().includes(q)));grid.innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span></div><div class="product-info"><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" type="button" aria-label="Add ${p.name}" data-add="${p.id}">+</button></div></div></article>`).join(""):'<div class="empty-state">No items found. Try another search.</div>'}
 buttons.forEach(b=>b.addEventListener("click",()=>{active=b.dataset.filter;buttons.forEach(x=>x.classList.toggle("active",x===b));draw()}));
 search?.addEventListener("input",draw);grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)addToCart(Number(b.dataset.add))});draw();
}
function renderCart(){
 const host=document.getElementById("cartContents");if(!host)return;
 const cart=getCart();const total=cart.reduce((s,x)=>{const p=PRODUCTS.find(p=>p.id===x.id);return s+(p?p.price*x.qty:0)},0);
 if(!cart.length){host.innerHTML='<div class="empty-cart"><div class="big">🛒</div><h3>Your cart is waiting</h3><p class="muted">Add something delicious from our menu.</p><a class="btn btn-primary" href="menu.html" style="margin-top:18px">Explore menu ↗</a></div>';return}
 host.innerHTML=`<div>${cart.map(x=>{const p=PRODUCTS.find(p=>p.id===x.id);return p?`<div class="cart-line"><img src="${p.image}" alt=""><div><h3>${p.name}</h3><small>${money(p.price)} each</small><div class="qty"><button data-change="-1" data-id="${p.id}">−</button><b>${x.qty}</b><button data-change="1" data-id="${p.id}">+</button><button class="remove-btn" data-remove="${p.id}">Remove</button></div></div><span class="cart-line-price">${money(p.price*x.qty)}</span></div>`:""}).join("")}</div><div class="summary-row total"><span>Total</span><span>${money(total)}</span></div><a class="btn btn-primary" href="checkout.html" style="width:100%;margin-top:15px">Proceed to checkout ↗</a>`;
 host.onclick=e=>{const c=e.target.closest("[data-change]"),r=e.target.closest("[data-remove]");let next=getCart();if(c){const id=Number(c.dataset.id),item=next.find(x=>x.id===id);item.qty+=Number(c.dataset.change);if(item.qty<=0)next=next.filter(x=>x.id!==id)}if(r)next=next.filter(x=>x.id!==Number(r.dataset.remove));saveCart(next);renderCart()};
}
function initCheckout(){
 const form=document.getElementById("checkoutForm"),summary=document.getElementById("checkoutSummary");if(!form||!summary)return;
 function drawSummary(){const cart=getCart();const total=cart.reduce((s,x)=>s+(PRODUCTS.find(p=>p.id===x.id)?.price||0)*x.qty,0);summary.innerHTML=cart.length?cart.map(x=>{const p=PRODUCTS.find(p=>p.id===x.id);return `<div class="summary-row"><span>${p.name} × ${x.qty}</span><b>${money(p.price*x.qty)}</b></div>`}).join("")+`<div class="summary-row total"><span>Total</span><span>${money(total)}</span></div>`:'<p class="muted">Your cart is empty. <a href="menu.html">Browse menu</a>.</p>';return {cart,total}}
 form.addEventListener("submit",e=>{e.preventDefault();const {cart,total}=drawSummary();if(!cart.length){alert("Please add items to your cart first.");return}const data=new FormData(form);const name=data.get("name").trim(),phone=data.get("phone").trim(),address=data.get("address").trim();if(!name||!phone||!address)return;const lines=cart.map(x=>{const p=PRODUCTS.find(p=>p.id===x.id);return `• ${p.name} x ${x.qty} = ${money(p.price*x.qty)}`});const message=`Hello Super Eat! I'd like to place an order.\n\nCustomer: ${name}\nPhone: ${phone}\nAddress: ${address}\nOrder type: ${data.get("orderType")}\n\nORDER:\n${lines.join("\n")}\n\nTotal: ${money(total)}\nPayment: ${data.get("payment")}\nNotes: ${data.get("notes")||"None"}\n\nPlease confirm my order.`;
 window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank","noopener");
 });
 drawSummary();
}
document.addEventListener("DOMContentLoaded",()=>{headerNav();updateCartCount();renderMenu();renderCart();initCheckout();document.querySelectorAll("[data-year]").forEach(x=>x.textContent=new Date().getFullYear())});