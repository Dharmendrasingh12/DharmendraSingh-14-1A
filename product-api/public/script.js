
const productList = document.getElementById("productList");
const productForm = document.getElementById("productForm");
const message = document.getElementById("message");

// GET API se products fetch karna
async function fetchProducts() {
  try {
    const response = await fetch("/api/products");

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const products = await response.json();

    displayProducts(products);
  } catch (error) {
    productList.textContent = "Error loading products.";
    console.error(error);
  }
}

// Products ko frontend par show karna
function displayProducts(products) {
  productList.replaceChildren();

  if (products.length === 0) {
    productList.textContent = "No products available.";
    return;
  }

  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    const title = document.createElement("h3");
    title.textContent = product.name;

    const id = document.createElement("p");
    id.textContent = `ID: ${product.id}`;

    const price = document.createElement("p");
    price.textContent = `Price: ₹${product.price}`;

    const rating = document.createElement("p");
    rating.textContent = `Rating: ⭐ ${product.rating}/5`;

    card.append(title, id, price, rating);
    productList.appendChild(card);
  });
}

// POST API se new product add karna
productForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const price = document.getElementById("price").value;
  const rating = document.getElementById("rating").value;

  const newProduct = {
    name: name,
    price: Number(price),
    rating: Number(rating)
  };

  try {
    const response = await fetch("/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newProduct)
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Could not add product");
    }

    message.textContent = "Product added successfully!";
    message.style.color = "green";

    productForm.reset();

    // API se latest data fetch karke display karna
    fetchProducts();
  } catch (error) {
    message.textContent = error.message;
    message.style.color = "red";
  }
});

// Page load hote hi products fetch karo
fetchProducts();
