
let products = [];
let cart = [];

async function loadProducts() {
  const response = await fetch("/api/products");
  products = await response.json();

  const productList = document.getElementById("productList");
  productList.innerHTML = "";

  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${product.image || "https://placehold.co/300x180"}"
           alt="${product.name}">
      <h3>${product.name}</h3>
      <p>${product.description || ""}</p>
      <h4>₹${product.price}</h4>
      <button onclick="addToCart('${product._id}')">
        Add to Cart
      </button>
      <button onclick="editProduct('${product._id}')">
        Edit
      </button>
    `;

    productList.appendChild(card);
  });
}

function addToCart(productId) {
  const product = products.find(p => p._id === productId);

  if (!product) return;

  const existing = cart.find(item => item.productId === productId);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity: 1
    });
  }

  renderCart();
}

function renderCart() {
  const cartList = document.getElementById("cartList");
  cartList.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <p>${item.name} - ₹${item.price}</p>
      <p>Quantity: ${item.quantity}</p>
      <button onclick="changeQuantity(${index}, -1)">-</button>
      <button onclick="changeQuantity(${index}, 1)">+</button>
      <button onclick="removeFromCart(${index})">Remove</button>
    `;

    cartList.appendChild(div);
  });

  document.getElementById("cartTotal").textContent =
    "Total: ₹" + total;
}

function changeQuantity(index, amount) {
  cart[index].quantity += amount;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  renderCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}

// Seller: Add or update product
document.getElementById("productForm").addEventListener(
  "submit",
  async function(event) {
    event.preventDefault();

    const productId = document.getElementById("productId").value;

    const productData = {
      name: document.getElementById("productName").value,
      price: Number(document.getElementById("productPrice").value),
      image: document.getElementById("productImage").value,
      description: document.getElementById("productDescription").value
    };

    const url = productId
      ? `/api/products/${productId}`
      : "/api/products";

    const method = productId ? "PUT" : "POST";

    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(productData)
    });

    const result = await response.json();

    if (!response.ok) {
      alert(result.message || "Unable to save product");
      return;
    }

    alert("Product saved successfully!");

    document.getElementById("productForm").reset();
    document.getElementById("productId").value = "";

    loadProducts();
  }
);

function editProduct(productId) {
  const product = products.find(p => p._id === productId);

  if (!product) return;

  document.getElementById("productId").value = product._id;
  document.getElementById("productName").value = product.name;
  document.getElementById("productPrice").value = product.price;
  document.getElementById("productImage").value = product.image || "";
  document.getElementById("productDescription").value =
    product.description || "";

  document.getElementById("seller").scrollIntoView();
}

// Checkout and Razorpay payment
document.getElementById("checkoutForm").addEventListener(
  "submit",
  async function(event) {
    event.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const customerName =
      document.getElementById("customerName").value;

    const customerEmail =
      document.getElementById("customerEmail").value;

    const response = await fetch("/api/create-order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        customerName,
        customerEmail,
        items: cart
      })
    });

    const orderData = await response.json();

    if (!response.ok) {
      alert(orderData.message || "Could not create order");
      return;
    }

    const options = {
      key: orderData.key,
      amount: orderData.amount,
      currency: orderData.currency,
      name: "My E-commerce Store",
      description: "Purchase products",
      order_id: orderData.orderId,

      handler: async function(paymentResponse) {
        const verifyResponse = await fetch("/api/verify-payment", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(paymentResponse)
        });

        const verifyData = await verifyResponse.json();

        if (verifyData.success) {
          alert("Payment successful!");

          cart = [];
          renderCart();
          loadOrders();
        } else {
          alert("Payment verification failed");
        }
      },

      prefill: {
        name: customerName,
        email: customerEmail
      },

      theme: {
        color: "#2563eb"
      }
    };

    const payment = new Razorpay(options);

    payment.on("payment.failed", function() {
      alert("Payment failed. Please try again.");
    });

    payment.open();
  }
);

// Show successful orders
async function loadOrders() {
  const response = await fetch("/api/orders");
  const orders = await response.json();

  const orderList = document.getElementById("orderList");
  orderList.innerHTML = "";

  orders.forEach(order => {
    const div = document.createElement("div");
    div.className = "order-card";

    div.innerHTML = `
      <h3>Order: ${order._id}</h3>
      <p>Customer: ${order.customerName}</p>
      <p>Email: ${order.customerEmail}</p>
      <p>Total: ₹${order.totalAmount}</p>
      <p>Status: ${order.status}</p>
    `;

    orderList.appendChild(div);
  });
}

loadProducts();
loadOrders();
