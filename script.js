/* ===== Data — edit prices here ===== */
const CATEGORIES = [
  { id:"deals", name:"Signature Deals" },
  { id:"pizza", name:"Pizza" },
  { id:"burgers", name:"Burgers" },
  { id:"broasts", name:"Broasts" },
  { id:"rolls", name:"Rolls" },
  { id:"starters", name:"Starters" },
];
const CATEGORY_IMG = {
  pizza:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800",
  burgers:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
  broasts:"https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800",
  rolls:"https://images.unsplash.com/photo-1561651823-34feb02250e4?w=800",
  starters:"https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=800",
  deals:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
};
const MENU = [
  { id:"s1", cat:"starters", name:"Fiery Chicken Shots", desc:"6 Pcs · pop-in-mouth spicy bites", price:320, img:"https://images.unsplash.com/photo-1585518419759-fc6738fb9d5c?w=400&h=300&fit=crop" },
  { id:"s2", cat:"starters", name:"Buffalo Hot Wings", desc:"6 Pcs · tangy buffalo glazed wings", price:450, img:"https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400&h=300&fit=crop" },
  { id:"s3", cat:"starters", name:"Crunchy Crumb Wings", desc:"6 Pcs · extra golden classic crunch", price:440, img:"https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=400&h=300&fit=crop" },
  { id:"s4", cat:"starters", name:"Premium Nuggets", desc:"6 Pcs · soft & juicy chicken breast nuggets", price:460, img:"https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=400&h=300&fit=crop" },
  { id:"s5", cat:"starters", name:"Southern Fried Strips", desc:"4 Pcs · buttermilk hand-breaded tenders", price:480, img:"https://images.unsplash.com/photo-1627662236973-4f825916457a?w=400&h=300&fit=crop" },
  { id:"s6", cat:"starters", name:"Alfredo Cream Pasta", desc:"Penne in rich parmesan white sauce", price:{Half:750, Full:1350}, img:"https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400&h=300&fit=crop" }, 
  { id:"b1", cat:"broasts", name:"Golden Crispy Broast", desc:"Quarter piece · served with bun, fries & dip", price:340, img:"https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&h=300&fit=crop" },
  { id:"b2", cat:"broasts", name:"Boneless Tender Broast", desc:"Crispy breast fillets with fries & garlic sauce", price:580, img:"https://images.unsplash.com/photo-1631515243166-7c5f87635742?w=400&h=300&fit=crop" },
  
  { id:"bg1", cat:"burgers", name:"Classic Crunch Zinger", desc:"Crispy breast fillet with lettuce & signature mayo", price:380, img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop" },
  { id:"bg2", cat:"burgers", name:"Monster Double Zinger", desc:"Two crispy fillets, double cheese & secret sauce", price:590, img:"https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop" },
  { id:"bg3", cat:"burgers", name:"Smokehouse BBQ Burger", desc:"Premium grilled patty with smoky BBQ glaze", price:570, img:"https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop" },
  
  { id:"r1", cat:"rolls", name:"Garlic Mayo Roll", desc:"Flaky paratha wrapper with creamy garlic mayo", price:220, img:"https://images.unsplash.com/photo-1605521606508-cd7167b684cf?w=400&h=300&fit=crop" },
  { id:"r2", cat:"rolls", name:"Smoked Malai Boti Roll", desc:"Charcoal grilled tender malai chicken pieces", price:270, img:"https://images.unsplash.com/photo-1585521606508-cd7167b684cf?w=400&h=300&fit=crop" },
  { id:"r3", cat:"rolls", name:"Arabian Spicy Shawarma", desc:"Pickled veggies, chicken & authentic tahini sauce", price:260, img:"https://images.unsplash.com/photo-1555939594-58d7cb561af1?w=400&h=300&fit=crop" },
  { id:"r4", cat:"rolls", name:"Loaded Mozzarella Pizza Roll", desc:"Stuffed with pepperoni, marinara & molten cheese", price:330, img:"https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop" },
  
  { id:"p1", cat:"pizza", name:"Supreme Chicken Feast Pizza", desc:"Loaded with Tikka, Fajita, veggies & premium cheese", price:{Small:499, Medium:899, Large:1499}, img:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop" },
  { id:"p2", cat:"pizza", name:"Four Cheese Blend Pizza", desc:"Gooey Mozzarella, Cheddar, Parmesan & Feta cheese", price:{Small:450, Medium:850, Large:1350}, img:"https://images.unsplash.com/photo-1573821663912-569905455b1c?w=400&h=300&fit=crop" },
  { id:"p3", cat:"pizza", name:"Golden Crust Calzone", desc:"Folded stone-baked pizza stuffed with spicy chicken", price:{Small:550, Medium:950}, img:"https://images.unsplash.com/photo-1571407614512-71b6f31ae359?w=400&h=300&fit=crop" },
  { id:"p4", cat:"pizza", name:"Stuffed Deep Dish Crust", desc:"Molten cheese ring inside a crispy, golden crust", price:{Small:620, Medium:1150}, img:"https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400&h=300&fit=crop" },
  
  { id:"d1", cat:"deals", name:"Deal 01", desc:"Crunch Burger + 2 Pcs Premium Nuggets", price:420, img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop" },
  { id:"d2", cat:"deals", name:"Deal 02", desc:"Spicy Zinger Roll + Extreme Mayo Roll", price:560, img:"https://images.unsplash.com/photo-1605521606508-cd7167b684cf?w=400&h=300&fit=crop" },
  { id:"d3", cat:"deals", name:"Deal 03", desc:"Classic Crunch Zinger + 2 Southern Strips", price:599, img:"https://images.unsplash.com/photo-1627662236973-4f825916457a?w=400&h=300&fit=crop" },
  { id:"d4", cat:"deals", name:"Deal 04", desc:"Classic Crunch Zinger + Extreme Mayo Roll", price:679, img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop" },
  { id:"d5", cat:"deals", name:"Deal 05", desc:"Zinger + BBQ Tikka Burger + 2 Crunchy Wings", price:849, img:"https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop" },
  { id:"d6", cat:"deals", name:"Deal 06", desc:"1 Pc Crispy Broast + Zinger + Extreme Mayo Roll", price:899, img:"https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&h=300&fit=crop" },
  { id:"d7", cat:"deals", name:"Deal 07", desc:"2 Classic Crunch Zingers + 2 Southern Strips", price:999, img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop" },
  { id:"d8", cat:"deals", name:"Deal 08", desc:"3 Crunchy Wings + 2 Extreme Rolls + 1L Soft Drink", price:1199, img:"https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=400&h=300&fit=crop" },
  { id:"d9", cat:"deals", name:"Deal 09", desc:"Small Supreme Pizza + 2 Southern Strips", price:650, img:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop" },
  { id:"d10", cat:"deals", name:"Deal 10", desc:"Small Supreme Pizza + Garlic Roll + Tikka Burger", price:880, img:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop" },
  { id:"d11", cat:"deals", name:"Deal 11", desc:"2 Small Supreme Pizzas + 2 Crunchy Wings", price:999, img:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop" },
  { id:"d12", cat:"deals", name:"Deal 12", desc:"Small Supreme Pizza + Crunch Zinger + Garlic Roll", price:1099, img:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop" },
  { id:"d13", cat:"deals", name:"Deal 13", desc:"Medium Supreme Pizza + Crunch Zinger", price:1199, img:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop" },
  { id:"d14", cat:"deals", name:"Deal 14", desc:"2 Medium Supreme Pizzas", price:1499, img:"https://images.unsplash.com/photo-1573821663912-569905455b1c?w=400&h=300&fit=crop" },
  { id:"d15", cat:"deals", name:"Deal 15", desc:"Large Supreme Pizza + 2 Crunchy Wings", price:1549, img:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop" },
  { id:"d16", cat:"deals", name:"Deal 16", desc:"Large Supreme Pizza + 4 Wings + Zinger + Roll + 1.5L Drink", price:1999, img:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop" }
];

const WA_NUMBER = "923153460654";

/* ===== State ===== */
let activeCat = "deals";
let cart = [];
let orderType = "delivery";
const variantSelected = {};

/* ===== LocalStorage Cart Persistence ===== */
function saveCart() {
  try {
    localStorage.setItem("bigpan_cart", JSON.stringify(cart));
  } catch (e) {
    console.warn("LocalStorage unavailable:", e);
  }
}

function loadCart() {
  try {
    const saved = localStorage.getItem("bigpan_cart");
    if (saved) cart = JSON.parse(saved);
  } catch (e) {
    console.warn("Could not load cart from storage:", e);
    cart = [];
  }
}

/* ===== Render ===== */
function priceOptions(p){
  if (typeof p === "number") return [{label:"Standard", value:p}];
  return Object.entries(p).map(([label,value])=>({label,value}));
}

function renderTabs(){
  document.getElementById("tabs").innerHTML = CATEGORIES.map(c=>
    `<button class="tab ${c.id===activeCat?"active":""}" onclick="setCat('${c.id}')">${c.name}</button>`
  ).join("");
}

function renderMenu(){
  const items = MENU.filter(i=>i.cat===activeCat);
  document.getElementById("menuGrid").innerHTML = items.map(it=>{
    const opts = priceOptions(it.price);
    const sel = variantSelected[it.id] || opts[0].label;
    const cur = opts.find(o=>o.label===sel) || opts[0];
    return `
      <article class="card" data-id="${it.id}">
        <div class="img">
          <img src="${it.img}" alt="${it.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop'">
        </div>
        <div class="card-body">
          <div class="card-row">
            <div style="min-width:0;flex:1"><h3>${it.name}</h3><p class="desc">${it.desc||""}</p></div>
            <div class="price gold-text">Rs. ${cur.value.toLocaleString()}</div>
          </div>
          ${opts.length>1?`<div class="variants">${opts.map(o=>`<button class="variant ${o.label===sel?"active":""}" onclick="setVariant('${it.id}','${o.label}')">${o.label}</button>`).join("")}</div>`:""}
          <div class="card-footer">
            <span class="label">House Special</span>
            <button class="btn-order" onclick="addToCart('${it.id}')">+ Order</button>
          </div>
        </div>
      </article>`;
  }).join("");
  requestAnimationFrame(()=>document.querySelectorAll(".card").forEach((c,i)=>setTimeout(()=>c.classList.add("in"), i*40)));
}

function setCat(id){ activeCat=id; renderTabs(); renderMenu(); }
function setVariant(id,label){ variantSelected[id]=label; renderMenu(); }

/* ===== Cart ===== */
function addToCart(itemId){
  const it = MENU.find(m=>m.id===itemId);
  const opts = priceOptions(it.price);
  const sel = variantSelected[itemId] || opts[0].label;
  const cur = opts.find(o=>o.label===sel);
  const key = `${itemId}::${cur.label}`;
  const existing = cart.find(l=>l.key===key);
  if (existing) existing.qty++;
  else cart.push({key, itemId, name:it.name, variant:cur.label, price:cur.value, qty:1});
  saveCart();
  renderCart();
  showToast(`✓ ${it.name} added`);
}

function setQty(key, qty){
  if (qty<=0) cart = cart.filter(l=>l.key!==key);
  else cart = cart.map(l=>l.key===key?{...l, qty}:l);
  saveCart();
  renderCart();
}

function removeLine(key){ 
  cart=cart.filter(l=>l.key!==key);
  saveCart();
  renderCart(); 
}

function renderCart(){
  const count = cart.reduce((s,l)=>s+l.qty,0);
  const total = cart.reduce((s,l)=>s+l.price*l.qty,0);
  const cc = document.getElementById("cartCount");
  cc.textContent = count;
  cc.style.display = count?"grid":"none";
  document.getElementById("cartItemsLabel").textContent = `${count} item${count===1?"":"s"}`;
  document.getElementById("subtotal").textContent = `Rs. ${total.toLocaleString()}`;
  document.getElementById("checkoutBtn").disabled = !cart.length;
  
  const lines = document.getElementById("cartLines");
  if (!cart.length) {
    lines.innerHTML = `<div class="empty"><h4 class="gold-text">Your bag is empty</h4><p>Add a signature pizza or deal to begin.</p></div>`;
    return;
  }
  
  lines.innerHTML = cart.map(l=>`
    <div class="line">
      <div class="info">
        <div class="name">${l.name}</div>
        <div class="meta">${l.variant} · Rs. ${l.price.toLocaleString()}</div>
        <div class="qty">
          <button onclick="setQty('${l.key}',${l.qty-1})">−</button>
          <span>${l.qty}</span>
          <button onclick="setQty('${l.key}',${l.qty+1})">+</button>
        </div>
      </div>
      <div class="right">
        <div class="total gold-text">Rs. ${(l.price*l.qty).toLocaleString()}</div>
        <button class="trash" onclick="removeLine('${l.key}')">🗑️</button>
      </div>
    </div>`).join("");
}

function openCart(){ 
  document.getElementById("drawer").classList.add("open");
  document.getElementById("overlay").classList.add("open");
}

function closeCart(){ 
  document.getElementById("drawer").classList.remove("open");
  document.getElementById("overlay").classList.remove("open");
}

/* ===== Checkout ===== */
function openCheckout(){ 
  closeCart();
  document.getElementById("modal").classList.add("open");
}

function closeCheckout(){ 
  document.getElementById("modal").classList.remove("open");
}

function setType(t){
  orderType = t;
  document.querySelectorAll(".type-toggle button").forEach(b=>b.classList.toggle("active", b.dataset.type===t));
  document.getElementById("addressWrap").style.display = t==="delivery"?"block":"none";
  document.getElementById("dineWrap").style.display = t==="delivery"?"none":"block";
  document.getElementById("fAddress").required = t==="delivery";
}

/* ===== Form Validation ===== */
function validatePhone(phone) {
  if (!phone) return true;
  const pkPattern = /^(03\d{9}|\+923\d{9})$/;
  return pkPattern.test(phone.replace(/\s/g, ""));
}

function submitOrder(e){
  e.preventDefault();
  
  const name = document.getElementById("fName").value.trim();
  const address = document.getElementById("fAddress").value.trim();
  const phone = document.getElementById("fPhone").value.trim();
  
  // Validation
  if (!name) {
    showToast("⚠️ Please enter your name");
    return;
  }
  
  if (orderType === "delivery" && !address) {
    showToast("⚠️ Please enter delivery address");
    return;
  }
  
  if (phone && !validatePhone(phone)) {
    showToast("⚠️ Phone format: 03XX XXXXXXX");
    return;
  }
  
  if (!cart.length) {
    showToast("⚠️ Cart is empty");
    return;
  }
  
  const total = cart.reduce((s,l)=>s+l.price*l.qty,0);
  const orderLabel = orderType==="delivery"?"🛵 Delivery":"🍽️ Dine-in";
  const loc = orderType==="delivery"?`*Address:* ${address}\n`:`*Dine-in at:* 6CW5+MJ, Mohni Bazar, Nawabshah\n`;
  const items = cart.map((l,i)=>`${i+1}. ${l.name} (${l.variant}) × ${l.qty} — Rs. ${(l.price*l.qty).toLocaleString()}`).join("\n");
  
  const msg =
    `*New Order — Big Pan Pizza*\n\n` +
    `*Order Type:* ${orderLabel}\n` +
    `*Name:* ${name}\n` + loc +
    (phone?`*Phone:* ${phone}\n`:"") +
    `\n*Order:*\n${items}\n\n` +
    `*Total:* Rs. ${total.toLocaleString()}\n\n` +
    `_Sent from bigpanpizza.com_`;
  
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  
  // Clear after sending
  cart = [];
  localStorage.removeItem("bigpan_cart");
  renderCart();
  closeCheckout();
  document.getElementById("orderForm").reset();
  setType("delivery");
  showToast("✓ Order sent! Check WhatsApp");
}

/* ===== Toast ===== */
let toastTimer;
function showToast(msg){
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove("show"), 2800);
}

/* ===== Initialization ===== */
document.addEventListener("DOMContentLoaded", () => {
  loadCart();
  renderTabs();
  renderMenu();
  renderCart();
});
