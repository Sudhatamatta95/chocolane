let cart = JSON.parse(localStorage.getItem('cart')) || {};

function addToCart(id){
  if(cart[id]){
    cart[id]++;
  } else {
    cart[id] = 1;
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCart();
}

function updateCart(){
  localStorage.setItem('cart', JSON.stringify(cart));
  const countEl = document.getElementById("cart-count");
  if(countEl) countEl.innerText = Object.values(cart).reduce((a,b)=>a+b, 0) || 0;
  const list = document.getElementById("cart-items");
  const content = document.getElementById("cart-content");
  const empty = document.getElementById("empty-cart");
  if(list){
    const total = document.getElementById("cart-total");
    list.innerHTML = "";
    let sum = 0;
    const cartItems = Object.keys(cart);
    if(cartItems.length === 0){
      if(content) content.style.display = 'none';
      if(empty) empty.style.display = 'block';
      return;
    }
    if(content) content.style.display = 'block';
    if(empty) empty.style.display = 'none';
    cartItems.forEach(id => {
      const item = products.find(p => p.id == id);
      const qty = cart[id];
      const itemTotal = item.price * qty;
      sum += itemTotal;
      list.innerHTML += `
        <li class="cart-item">
          <img src="${item.img}" alt="${item.name}">
          <div>
            <strong>${item.name}</strong><br>
            ₹${item.price} x ${qty} = ₹${itemTotal}
          </div>
          <div>
            <button onclick="changeQuantity(${id}, -1)">-</button>
            <span>${qty}</span>
            <button onclick="changeQuantity(${id}, 1)">+</button>
            <button onclick="removeFromCart(${id})">Remove</button>
          </div>
        </li>`;
    });
    if(total) total.innerText = sum;
  }
}

function changeQuantity(id, delta){
  cart[id] += delta;
  if(cart[id] <= 0) delete cart[id];
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCart();
}

function removeFromCart(id){
  delete cart[id];
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCart();
}

function toggleCart(){
  window.open('cart.html', '_blank');
}
