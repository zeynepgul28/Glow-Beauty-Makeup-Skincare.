let cartItems = [];

const productDetails = {
  "Luxury Makeup Set": {
    img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600",
    price: 39.99,
    description: "A complete luxury makeup set designed for daily and special occasion looks. It includes essential beauty products for a glowing, professional finish."
  },
  "Pink Lipstick": {
    img: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600",
    price: 14.99,
    description: "A soft pink lipstick with a smooth texture and long-lasting color. Perfect for everyday makeup and natural beauty looks."
  },
  "Hydrating Cream": {
    img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600",
    price: 24.99,
    description: "A moisturizing skincare cream that helps dry skin feel softer, smoother and more refreshed throughout the day."
  },
  "Luxury Perfume": {
    img: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600",
    price: 49.99,
    description: "An elegant perfume with a premium scent. It is suitable for daily use, evening plans and special events."
  },
  
  "Rose Perfume": {
    img: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600",
    price: 44.99,
    description: "A romantic rose-scented perfume with a soft and elegant fragrance. Ideal for users who enjoy floral scents."
  }
};

function openProductDetail(name) {
  const product = productDetails[name];

  document.getElementById("detailImg").src = product.img;
  document.getElementById("detailName").innerText = name;
  document.getElementById("detailPrice").innerText = "$" + product.price.toFixed(2);
  document.getElementById("detailDescription").innerText = product.description;

  document.getElementById("detailCartBtn").onclick = function () {
    addToCart(name, product.price);
    closeProductDetail();
  };

  document.getElementById("productDetailPopup").style.display = "flex";
}

function closeProductDetail() {
  document.getElementById("productDetailPopup").style.display = "none";
}

function addToCart(name, price) {
  const existingItem = cartItems.find(item => item.name === name);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cartItems.push({
      name: name,
      price: price,
      quantity: 1
    });
  }

  updateCart();
  openCart();
}

function updateCart() {
  const cartCount = document.getElementById("cartCount");
  const cartList = document.getElementById("cartList");
  const cartTotal = document.getElementById("cartTotal");

  cartList.innerHTML = "";

  let totalItems = 0;
  let totalPrice = 0;

  cartItems.forEach((item, index) => {
    totalItems += item.quantity;
    totalPrice += item.price * item.quantity;

    cartList.innerHTML += `
      <div class="cart-item">
        <div class="cart-info">
          <strong>${item.name}</strong>
          <p>$${item.price.toFixed(2)} x ${item.quantity}</p>
        </div>

        <div>
          <button onclick="decreaseQuantity(${index})">-</button>
          <button onclick="increaseQuantity(${index})">+</button>
          <button onclick="removeFromCart(${index})">Remove</button>
        </div>
      </div>
    `;
  });

  if (cartItems.length === 0) {
    cartList.innerHTML = "<p>Your cart is empty.</p>";
  }

  cartCount.innerText = totalItems;
  cartTotal.innerText = "Total: $" + totalPrice.toFixed(2);
}

function increaseQuantity(index) {
  cartItems[index].quantity++;
  updateCart();
}

function decreaseQuantity(index) {
  if (cartItems[index].quantity > 1) {
    cartItems[index].quantity--;
  } else {
    cartItems.splice(index, 1);
  }

  updateCart();
}

function removeFromCart(index) {
  cartItems.splice(index, 1);
  updateCart();
}

function openCart() {
  document.getElementById("cartPopup").style.display = "flex";
  document.getElementById("checkoutMsg").innerText = "";
}

function closeCart() {
  document.getElementById("cartPopup").style.display = "none";
}

function checkout() {
  if (cartItems.length === 0) {
    document.getElementById("checkoutMsg").innerText = "Your cart is empty.";
  } else {
    document.getElementById("checkoutMsg").innerText = "Order completed successfully!";
    cartItems = [];
    updateCart();
  }
}

function filterProducts(category) {
  const products = document.querySelectorAll(".product");

  products.forEach(product => {
    if (category === "all" || product.classList.contains(category)) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
}

function openOffer() {
  document.getElementById("offerPopup").style.display = "flex";
}

function closeOffer() {
  document.getElementById("offerPopup").style.display = "none";
}

document.getElementById("themeBtn").addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    this.innerText = "☀️";
  } else {
    this.innerText = "🌙";
  }
});

let beforeAfter = false;

function changeBeforeAfter() {
  const img = document.getElementById("beforeAfterImg");

  if (beforeAfter === false) {
    img.src = "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800";
    beforeAfter = true;
  } else {
    img.src = "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800";
    beforeAfter = false;
  }
}

function showQuizResult(type) {
  const result = document.getElementById("quizResult");

  if (type === "dry") {
    result.innerText = "Recommended product: Hydrating Cream";
  } else if (type === "oily") {
    result.innerText = "Recommended product: Glow Serum";
  } else {
    result.innerText = "Recommended product: Sensitive Skin Cleanser";
  }
}

const reviews = [
  {
    text: "“The products are amazing. My skin looks so fresh!”",
    name: "- Lara"
  },
  {
    text: "“I love the design and the quality. Perfect brand!”",
    name: "- Sofia"
  },
  {
    text: "“The lipstick color is beautiful and long lasting.”",
    name: "- Emma"
  },
  {
    text: "“The shopping cart and product filter are very easy to use.”",
    name: "- Mia"
  }
];

let currentReview = 0;

function nextReview() {
  currentReview++;

  if (currentReview >= reviews.length) {
    currentReview = 0;
  }

  document.getElementById("reviewText").innerText = reviews[currentReview].text;
  document.getElementById("reviewName").innerText = reviews[currentReview].name;
}

function subscribe() {
  const email = document.getElementById("emailInput").value;
  const message = document.getElementById("newsletterMsg");

  if (email === "") {
    message.innerText = "Please enter your email address.";
    message.style.color = "red";
  } else if (!email.includes("@") || !email.includes(".")) {
    message.innerText = "Please enter a valid email address.";
    message.style.color = "red";
  } else {
    message.innerText = "Thank you for subscribing!";
    message.style.color = "green";
  }
}

updateCart();