// script.js

// Menu data - categories with items, including special combo
const menuData = [
  {
    category: 'SINGLE PARATHAS',
    items: [
      { id: '1', name: 'Aloo Paratha', desc: 'Spicy potato stuffing', price: 50, time: '10 min', img: 'https://via.placeholder.com/300x200?text=Aloo+Paratha', veg: true },
      { id: '2', name: 'Paneer Paratha', desc: 'Cottage cheese stuffing', price: 60, time: '12 min', img: 'https://via.placeholder.com/300x200?text=Paneer+Paratha', veg: true },
      { id: '3', name: 'Onion Paratha', desc: 'Chopped onion stuffing', price: 45, time: '10 min', img: 'https://via.placeholder.com/300x200?text=Onion+Paratha', veg: true },
      { id: '4', name: 'Gobhi Paratha', desc: 'Cauliflower stuffing', price: 55, time: '12 min', img: 'https://via.placeholder.com/300x200?text=Gobhi+Paratha', veg: true },
      { id: '5', name: 'Mix Veg Paratha', desc: 'Mixed vegetable stuffing', price: 50, time: '10 min', img: 'https://via.placeholder.com/300x200?text=Mix+Veg+Paratha', veg: true },
      { id: '6', name: 'Cheese Paratha', desc: 'Melted cheese stuffing', price: 70, time: '12 min', img: 'https://via.placeholder.com/300x200?text=Cheese+Paratha', veg: true },
      { id: '7', name: 'Butter Plain Paratha', desc: 'Plain with butter', price: 40, time: '8 min', img: 'https://via.placeholder.com/300x200?text=Butter+Plain+Paratha', veg: true },
      { id: '8', name: 'Lachha Paratha', desc: 'Layered paratha', price: 45, time: '10 min', img: 'https://via.placeholder.com/300x200?text=Lachha+Paratha', veg: true },
      { id: '9', name: 'Ajwain Paratha', desc: 'Carom seeds flavor', price: 45, time: '10 min', img: 'https://via.placeholder.com/300x200?text=Ajwain+Paratha', veg: true },
      { id: '10', name: 'Methi Paratha', desc: 'Fenugreek leaves', price: 50, time: '10 min', img: 'https://via.placeholder.com/300x200?text=Methi+Paratha', veg: true },
    ]
  },
  {
    category: 'SPECIAL & STUFFED PARATHAS',
    items: [
      { id: '11', name: 'Paneer Cheese Paratha', desc: 'Paneer and cheese mix', price: 80, time: '15 min', img: 'https://via.placeholder.com/300x200?text=Paneer+Cheese+Paratha', veg: true },
      { id: '12', name: 'Corn Cheese Paratha', desc: 'Corn and cheese', price: 75, time: '15 min', img: 'https://via.placeholder.com/300x200?text=Corn+Cheese+Paratha', veg: true },
      { id: '13', name: 'Mushroom Paratha', desc: 'Mushroom stuffing', price: 70, time: '15 min', img: 'https://via.placeholder.com/300x200?text=Mushroom+Paratha', veg: true },
      { id: '14', name: 'Soya Paratha', desc: 'Soya chunks', price: 65, time: '15 min', img: 'https://via.placeholder.com/300x200?text=Soya+Paratha', veg: true },
      { id: '15', name: 'Dal Paratha', desc: 'Lentil stuffing', price: 60, time: '15 min', img: 'https://via.placeholder.com/300x200?text=Dal+Paratha', veg: true },
    ]
  },
  {
    category: 'COMBO MEALS',
    items: [
      { id: '16', name: '2 Parathas + Curd + Pickle', desc: 'Choose any 2', price: 120, time: '20 min', img: 'https://via.placeholder.com/300x200?text=Combo+1', veg: true, discount: 10 },
      { id: '17', name: '3 Parathas + Butter + Curd', desc: 'Choose any 3', price: 180, time: '25 min', img: 'https://via.placeholder.com/300x200?text=Combo+2', veg: true, discount: 15 },
      { id: '18', name: 'Family Combo (6 Parathas + Sides)', desc: 'Family pack', price: 350, time: '40 min', img: 'https://via.placeholder.com/300x200?text=Family+Combo', veg: true, discount: 20 },
      { id: '19', name: 'Office Lunch Combo', desc: 'For office', price: 200, time: '30 min', img: 'https://via.placeholder.com/300x200?text=Office+Combo', veg: true, discount: 10 },
      { id: '24', name: '49 Parathas Special', desc: 'Assorted pack of 49 parathas at special price', price: 2000, time: '60 min', img: 'https://via.placeholder.com/300x200?text=49+Parathas+Special', veg: true, discount: 500 },
    ]
  },
  {
    category: 'ADD-ONS',
    items: [
      { id: '20', name: 'Extra Butter', desc: 'Additional butter', price: 10, time: '0 min', img: 'https://via.placeholder.com/300x200?text=Extra+Butter', veg: true },
      { id: '21', name: 'Extra Curd', desc: 'Additional curd', price: 15, time: '0 min', img: 'https://via.placeholder.com/300x200?text=Extra+Curd', veg: true },
      { id: '22', name: 'Extra Pickle', desc: 'Additional pickle', price: 10, time: '0 min', img: 'https://via.placeholder.com/300x200?text=Extra+Pickle', veg: true },
      { id: '23', name: 'Extra Cheese', desc: 'Additional cheese', price: 20, time: '0 min', img: 'https://via.placeholder.com/300x200?text=Extra+Cheese', veg: true },
    ]
  }
];

// Cart and orders - persisted in localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let orders = JSON.parse(localStorage.getItem('orders')) || [];

// Render menu items with lazy loading
function renderMenu() {
  const categoriesDiv = document.getElementById('menu-categories');
  categoriesDiv.innerHTML = '';
  menuData.forEach(cat => {
    const catDiv = document.createElement('div');
    catDiv.classList.add('category');
    catDiv.innerHTML = `<h3>${cat.category}</h3><div class="items-grid"></div>`;
    const grid = catDiv.querySelector('.items-grid');
    cat.items.forEach(item => {
      const card = document.createElement('div');
      card.classList.add('item-card');
      card.innerHTML = `
        <img class="item-img" src="${item.img}" alt="${item.name}" loading="lazy">
        <div class="item-info">
          <span class="veg-badge">Veg</span>
          <h4 class="item-name">${item.name}</h4>
          <p class="item-desc">${item.desc}</p>
          <div class="item-meta">
            <span>₹${item.price}</span>
            <span>${item.time}</span>
          </div>
          <div class="addons">
            <!-- Custom add-ons can be added here -->
          </div>
          <div class="quantity">
            <button class="qty-btn minus" data-id="${item.id}">-</button>
            <input class="qty-input" type="number" value="1" min="1" data-id="${item.id}">
            <button class="qty-btn plus" data-id="${item.id}">+</button>
          </div>
          <button class="add-to-cart" data-id="${item.id}">Add to Cart</button>
        </div>
      `;
      grid.appendChild(card);
    });
    categoriesDiv.appendChild(catDiv);
  });
}

// Update cart UI and storage
function updateCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cart-count').textContent = count;
  document.getElementById('mobile-cart-count').textContent = count;
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty) - ((item.discount || 0) * item.qty), 0);
  document.getElementById('mobile-cart-total').textContent = total;
  const cartBar = document.querySelector('.cart-bar');
  if (count > 0) {
    cartBar.classList.add('show');
  } else {
    cartBar.classList.remove('show');
  }
}

// Render cart modal content
function renderCart() {
  const itemsDiv = document.getElementById('cart-items');
  itemsDiv.innerHTML = '';
  cart.forEach(item => {
    itemsDiv.innerHTML += `
      <div class="cart-item">
        <span>${item.name} x ${item.qty}</span>
        <span>₹${(item.price * item.qty) - ((item.discount || 0) * item.qty)}</span>
        <button class="remove-item" data-id="${item.id}">Remove</button>
      </div>
    `;
  });
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty) - ((item.discount || 0) * item.qty), 0);
  document.getElementById('cart-total').textContent = total;
  document.getElementById('checkout-btn').disabled = total <= 0 || cart.length === 0;
}

// Generate unique order ID
function generateOrderId() {
  return 'ORD' + Date.now();
}

// Start order status timer
function startOrderTimer() {
  let time = 30 * 60;
  const timer = document.getElementById('timer');
  const statusDiv = document.querySelector('.status');
  statusDiv.innerHTML = `
    <div class="status-item active">Order Received</div>
    <div class="status-item">Preparing</div>
    <div class="status-item">Ready</div>
    <div class="status-item">Delivered</div>
  `;
  const interval = setInterval(() => {
    time--;
    const min = Math.floor(time / 60);
    const sec = time % 60;
    timer.textContent = `${min}:${sec < 10 ? '0' + sec : sec}`;
    if (time <= 20 * 60) statusDiv.children[1].classList.add('active');
    if (time <= 10 * 60) statusDiv.children[2].classList.add('active');
    if (time <= 0) {
      statusDiv.children[3].classList.add('active');
      clearInterval(interval);
    }
  }, 1000);
  document.getElementById('delivery-time').textContent = '30 min';
}

// Generate formatted WhatsApp message
function generateWaMessage(order) {
  let msg = `Order ID: ${order.id}%0A`;
  msg += `Customer Name: ${order.name}%0A`;
  msg += `Phone: ${order.phone}%0A`;
  msg += `Address: ${order.address}%0A`;
  msg += `Payment Method: ${order.paymentMethod === 'COD' ? 'Cash on Delivery' : 'UPI (Payment Done)'}%0A`;
  msg += `Items:%0A`;
  order.items.forEach(item => {
    msg += `${item.name} x ${item.qty} - ₹${(item.price * item.qty) - ((item.discount || 0) * item.qty)}%0A`;
  });
  msg += `Total: ₹${order.amount}%0A`;
  msg += `Please confirm the order.`;
  return msg;
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  renderMenu();
  updateCart();

  // Hamburger menu toggle
  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('nav-menu').classList.toggle('active');
  });

  // Add to cart
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', e => {
      const id = e.target.dataset.id;
      const qty = parseInt(e.target.previousElementSibling.querySelector('.qty-input').value);
      const item = menuData.flatMap(cat => cat.items).find(i => i.id === id);
      const cartItem = cart.find(c => c.id === id);
      if (cartItem) {
        cartItem.qty += qty;
      } else {
        cart.push({ ...item, qty });
      }
      updateCart();
    });
  });

  // Quantity buttons
  document.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      const input = e.target.parentElement.querySelector('.qty-input');
      let val = parseInt(input.value);
      if (e.target.classList.contains('minus') && val > 1) val--;
      else if (e.target.classList.contains('plus')) val++;
      input.value = val;
    });
  });

  // View cart
  [document.getElementById('cart-link'), document.getElementById('mobile-view-cart')].forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      renderCart();
      document.getElementById('cart-modal').style.display = 'block';
    });
  });

  // Close modals
  document.querySelectorAll('.close').forEach(closeBtn => {
    closeBtn.addEventListener('click', () => closeBtn.closest('.modal').style.display = 'none');
  });

  // Remove from cart
  document.getElementById('cart-modal').addEventListener('click', e => {
    if (e.target.classList.contains('remove-item')) {
      const id = e.target.dataset.id;
      cart = cart.filter(item => item.id !== id);
      updateCart();
      renderCart();
    }
  });

  // Checkout button
  document.getElementById('checkout-btn').addEventListener('click', () => {
    document.getElementById('cart-modal').style.display = 'none';
    document.getElementById('checkout-modal').style.display = 'block';
  });

  // Checkout form submit
  document.getElementById('checkout-form').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.querySelector('[name="name"]').value;
    const phone = document.querySelector('[name="phone"]').value;
    const address = document.querySelector('[name="address"]').value;
    const payment = document.querySelector('[name="payment"]').value;
    if (!name || !phone || !address || !payment) return;
    document.getElementById('checkout-modal').style.display = 'none';
    // Render summary
    const summaryItems = document.getElementById('summary-items');
    summaryItems.innerHTML = '';
    cart.forEach(item => {
      summaryItems.innerHTML += `
        <div class="cart-item">
          <span>${item.name} x ${item.qty}</span>
          <span>₹${(item.price * item.qty) - ((item.discount || 0) * item.qty)}</span>
        </div>
      `;
    });
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty) - ((item.discount || 0) * item.qty), 0);
    document.getElementById('summary-total').textContent = total;
    document.getElementById('summary-modal').style.display = 'block';
    // Store temp details
    window.tempOrderDetails = { name, phone, address, payment, total };
  });

  // Confirm button in summary
  document.getElementById('confirm-btn').addEventListener('click', () => {
    document.getElementById('summary-modal').style.display = 'none';
    const { name, phone, address, payment, total } = window.tempOrderDetails;
    const orderId = generateOrderId();
    const order = {
      id: orderId,
      items: cart.map(item => ({ ...item })),
      amount: total,
      timestamp: Date.now(),
      status: 'Received',
      name,
      phone,
      address,
      paymentMethod: payment
    };
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    if (payment === 'UPI') {
      // Show payment modal with dynamic links and QR
      document.getElementById('order-id').textContent = orderId;
      document.getElementById('pay-amount').textContent = total;
      const upiBase = `&pn=49%20Parathas&am=${total}&cu=INR&tn=${orderId}`;
      const qrLink = `upi://pay?pa=7248700377@ybl${upiBase}`;
      const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(qrLink)}&size=200x200`;
      const upiSection = document.getElementById('upi-section');
      upiSection.innerHTML = `
        <img src="${qrSrc}" alt="Scan to Pay with UPI" loading="lazy">
        <button class="btn" onclick="location.href='phonepe://pay?pa=7248700377@ybl${upiBase}'">Pay with PhonePe</button>
        <button class="btn" onclick="location.href='gpay://upi/pay?pa=physicsfables@okhdfcbank${upiBase}'">Pay with Google Pay</button>
        <button class="btn" onclick="location.href='paytm://pay?pa=7248700377@ptaxis${upiBase}'">Pay with Paytm</button>
      `;
      document.getElementById('payment-modal').style.display = 'block';
    } else {
      // COD: direct WhatsApp and confirmation
      const waUrl = `https://wa.me/917248700377?text=${generateWaMessage(order)}`;
      window.open(waUrl, '_blank');
      document.getElementById('conf-order-id').textContent = orderId;
      document.getElementById('confirmation').classList.remove('hidden');
      startOrderTimer();
      cart = [];
      updateCart();
    }
  });

  // WhatsApp button in payment (for UPI)
  document.getElementById('whatsapp-btn').addEventListener('click', () => {
    const order = orders[orders.length - 1];
    const waUrl = `https://wa.me/917248700377?text=${generateWaMessage(order)}`;
    window.open(waUrl, '_blank');
    document.getElementById('payment-modal').style.display = 'none';
    document.getElementById('conf-order-id').textContent = order.id;
    document.getElementById('confirmation').classList.remove('hidden');
    startOrderTimer();
    cart = [];
    updateCart();
  });

  // CTA smooth scroll
  document.querySelector('.cta').addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(e.target.href).scrollIntoView({ behavior: 'smooth' });
  });

  // Floating WhatsApp
  document.getElementById('whatsapp-float').addEventListener('click', e => {
    e.preventDefault();
    window.open('https://wa.me/917248700377', '_blank');
  });
});