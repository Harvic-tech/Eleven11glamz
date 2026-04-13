const products = [
  {
    id: 1,
    name: 'Poedagar Chain Strap',
    price: 25000,
    category: 'Watches',
    tag: 'Best Seller',
    details: 'Elegant chain strap wristwatch.',
    image: 'poedagar.jpeg'
  },
  {
    id: 2,
    name: 'G-Shock with Full Box',
    price: 35000,
    category: 'Watches',
    tag: 'Box Included',
    details: 'Durable and bold G-Shock design.',
    image: 'gshock.jpeg'
  },
  {
    id: 3,
    name: 'Curren Active Chronograph',
    price: 39000,
    category: 'Watches',
    tag: 'Premium Look',
    details: 'Luxury chronograph leather watch.',
    image: 'curren.jpeg'
  },
  {
    id: 4,
    name: 'Tomi Leather Set',
    price: 32000,
    category: 'Watches',
    tag: 'Leather Set',
    details: 'Complete stylish leather set.',
    image: 'tomi.jpeg'
  },
  {
    id: 5,
    name: 'Gold Replica Jewelry Set',
    price: 3500,
    category: 'Jewelry',
    tag: 'From ₦3,500 upward',
    details: 'Necklaces, earrings, bangles & bracelets.',
    image: 'jewelry.jpeg'
  },
  {
    id: 6,
    name: 'Rings / Wedding Bands',
    price: 5000,
    category: 'Jewelry',
    tag: 'Couple Picks',
    details: 'Male & female rings.',
    image: 'rings.jpeg'
  },
  {
    id: 7,
    name: 'Cartier Chronograph',
    price: 30000,
    category: 'Watches',
    tag: 'With Box',
    details: 'Luxury chronograph design.',
    image: 'cartier.jpeg'
  },
  {
    id: 8,
    name: 'Tommy Hilfiger Watch',
    price: 35000,
    category: 'Watches',
    tag: 'With Box',
    details: 'Clean premium design.',
    image: 'tommy.jpeg'
  },
  {
    id: 9,
    name: 'Valenzo Plastic Strap',
    price: 15000,
    category: 'Watches',
    tag: 'Unisex',
    details: 'Comfortable everyday wear.',
    image: 'valenzo.jpeg'
  },
  {
    id: 10,
    name: 'Ferrari Smartwatch',
    price: 40000,
    category: 'Accessories',
    tag: 'Smartwatch',
    details: 'Modern smart design.',
    image: 'ferrari.jpeg'
  },
  {
    id: 11,
    name: 'Watch Organizer',
    price: 18000,
    category: 'Accessories',
    tag: 'Organizer',
    details: 'Store multiple watches safely.',
    image: 'organizer.jpeg'
  },
  {
     id: 12,
    name: 'Couples Poedager',
    price: 40000,
    category: 'Watches',
    tag: 'Couple Set',
    details: 'Elegant Couple Set.',
    image: 'Couple.jpeg'
  },
  {
     id: 13,
    name: 'poedager Leather Strap',
    price: 23000,
    category: 'Watches',
    tag: 'Leather Strap',
    details: 'Elegant leather strap wristwatch.',
    image: 'leather.jpeg'
  },
  {
     id: 14,
    name: 'Unisex Stock Watch',
    price: 6500,
    category: 'Watches',
    tag: 'Unisex',
    details: 'Simple and stylish design.',
    image: 'unisex.jpeg'
  },
  {
     id: 15,
    name: 'Unisex Ice Set',
    price: 20000,
    category: 'Watches and Accessories',
    tag: 'Unisex',
    details: 'Simple and stylish design.',
    image: 'ice.jpeg'
  },
  {
     id: 16,
    name: 'Gold replica unisex earrings',
    price: 5000,
    category: 'Accessories',
    tag: 'Unisex',
    details: 'Stylish design.',
    image: 'Pin.jpeg'
  },
  {
     id: 17,
    name: 'Quality Unisex Bangle',
    price: 4500,
    category: 'Accessories',
    tag: 'Unisex',
    details: 'Stylish design.',
    image: 'bangle.jpeg'
  },
  {
     id: 18,
    name: 'Stylish Tennis Necklace and Bracelet',
    price: 10000,
    category: 'Accessories',
    tag: 'Female',
    details: 'Stylish design.',
    image: 'Tennis.jpeg'
  },
  {
     id: 19,
    name: 'Gold Replica Necklace',
    price: 9500,
    category: 'Accessories',
    tag: 'Ladies Necklace',
    details: 'Classy design.',
    image: 'necklace.jpeg'
  }
];


let cart = JSON.parse(localStorage.getItem('eleven11_cart')) || [];
let reviews = JSON.parse(localStorage.getItem('eleven11_reviews')) || [
  {
    name: 'Amaka',
    rating: 5,
    text: 'Very classy pieces and fast response on WhatsApp. I loved what I got!',
    date: new Date().toLocaleDateString()
  },
  {
    name: 'Damilola',
    rating: 4,
    text: 'Affordable and beautiful. The watch looked even better in real life.',
    date: new Date().toLocaleDateString()
  }
];

const productsGrid = document.getElementById('productsGrid');
const cartItems = document.getElementById('cartItems');
const emptyCart = document.getElementById('emptyCart');
const cartCount = document.getElementById('cart-count');
const summaryItems = document.getElementById('summaryItems');
const summaryTotal = document.getElementById('summaryTotal');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const sortFilter = document.getElementById('sortFilter');
const reviewsList = document.getElementById('reviewsList');
const reviewForm = document.getElementById('reviewForm');

function formatPrice(value) {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0
  }).format(value);
}

function renderProducts() {
  let filtered = [...products];
  const searchTerm = searchInput.value.toLowerCase().trim();
  const category = categoryFilter.value;
  const sort = sortFilter.value;

  if (searchTerm) {
    filtered = filtered.filter(product =>
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm) ||
      product.details.toLowerCase().includes(searchTerm)
    );
  }

  if (category !== 'all') {
    filtered = filtered.filter(product => product.category === category);
  }

  if (sort === 'low-high') filtered.sort((a, b) => a.price - b.price);
  if (sort === 'high-low') filtered.sort((a, b) => b.price - a.price);

  productsGrid.innerHTML = filtered.map(product => `
    <div class="product-card">
      <div class="product-image-wrap">
        <img src="${product.image}" alt="${product.name}" onclick="openImageModal('${product.image}')" />
        <span class="badge">${product.tag}</span>
      </div>
      <div class="product-body">
        <div>
          <h3>${product.name}</h3>
          <p class="small">${product.details}</p>
        </div>
        <div class="product-meta">
          <span class="price">${formatPrice(product.price)}</span>
          <span class="small">${product.category}</span>
        </div>
        <div class="product-actions">
          <button class="btn btn-gold" onclick="addToCart(${product.id})">Add to Cart</button>
          <button class="btn btn-dark" onclick="buyNow(${product.id})">Quick Order</button>
        </div>
      </div>
    </div>
  `).join('');
}

function addToCart(productId) {
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    const product = products.find(item => item.id === productId);
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  renderCart();
}

function buyNow(productId) {
  const product = products.find(item => item.id === productId);
  const message = `Hello ELEVEN 11 GLAMZ,%0A%0AI want to order:%0A- ${product.name} (${formatPrice(product.price)})%0A%0APlease confirm availability.`;
  window.open(`https://wa.me/2348147501640?text=${message}`, '_blank');
}

function updateQty(productId, action) {
  cart = cart.map(item => {
    if (item.id === productId) {
      if (action === 'increase') item.qty += 1;
      if (action === 'decrease') item.qty -= 1;
    }
    return item;
  }).filter(item => item.qty > 0);

  saveCart();
  renderCart();
}

function removeItem(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  renderCart();
}

function saveCart() {
  localStorage.setItem('eleven11_cart', JSON.stringify(cart));
}

function renderCart() {
  cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  summaryItems.textContent = cart.reduce((sum, item) => sum + item.qty, 0);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  summaryTotal.textContent = formatPrice(total);

  if (cart.length === 0) {
    cartItems.innerHTML = '';
    emptyCart.style.display = 'block';
    return;
  }

  emptyCart.style.display = 'none';

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" />
      <div>
        <h4>${item.name}</h4>
        <p class="small">${formatPrice(item.price)} each</p>
        <div class="qty-box">
          <button class="qty-btn" onclick="updateQty(${item.id}, 'decrease')">−</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${item.id}, 'increase')">+</button>
        </div>
      </div>
      <div style="text-align: right;">
        <strong>${formatPrice(item.price * item.qty)}</strong><br>
        <button class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
      </div>
    </div>
  `).join('');
}

function sendToWhatsApp() {
  if (cart.length === 0) {
    alert('Your cart is empty. Please add at least one item.');
    return;
  }

  const orderLines = cart
    .map(item => `- ${item.name} x${item.qty} = ${formatPrice(item.price * item.qty)}`)
    .join('%0A');

  const total = formatPrice(cart.reduce((sum, item) => sum + item.price * item.qty, 0));

  const message = `Hello ELEVEN 11 GLAMZ,%0A%0AI want to place an order:%0A${orderLines}%0A%0ATotal: ${total}%0A%0APlease confirm availability and delivery details.`;

  window.open(`https://wa.me/2348147501640?text=${message}`, '_blank');
}

function renderReviews() {
  reviewsList.innerHTML = reviews.map(review => `
    <div class="review-card" style="margin-bottom: 1rem;">
      <div style="display:flex; justify-content:space-between; gap:1rem; margin-bottom:.6rem; flex-wrap:wrap;">
        <strong>${review.name}</strong>
        <span class="muted">${review.date}</span>
      </div>
      <div class="stars">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
      <p class="muted" style="margin-top:.7rem;">${review.text}</p>
    </div>
  `).join('');
}

reviewForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('reviewName').value.trim();
  const rating = Number(document.getElementById('reviewRating').value);
  const text = document.getElementById('reviewText').value.trim();

  if (!name || !rating || !text) return;

  const newReview = {
    name,
    rating,
    text,
    date: new Date().toLocaleDateString()
  };

  reviews.unshift(newReview);
  localStorage.setItem('eleven11_reviews', JSON.stringify(reviews));
  renderReviews();
  reviewForm.reset();
});

searchInput.addEventListener('input', renderProducts);
categoryFilter.addEventListener('change', renderProducts);
sortFilter.addEventListener('change', renderProducts);

document.getElementById('year').textContent = new Date().getFullYear();

renderProducts();
renderCart();
renderReviews();
function openImageModal(src) {
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImage');

  modal.style.display = 'flex';
  modalImg.src = src;

  document.body.style.overflow = 'hidden'; // 🔥 stop scroll
}

function closeImageModal() {
  document.getElementById('imageModal').style.display = 'none';
  document.body.style.overflow = 'auto'; // restore scroll
}

