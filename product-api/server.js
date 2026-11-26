
const express = require("express");
const app = express();

const PORT = 3000;

// Middleware
app.use(express.json());

// Frontend files serve karna
app.use(express.static("public"));

// Sample product data
let products = [
  {
    id: 1,
    name: "Laptop",
    price: 55000,
    rating: 4.5
  },
  {
    id: 2,
    name: "Smartphone",
    price: 25000,
    rating: 4.2
  },
  {
    id: 3,
    name: "Headphones",
    price: 2000,
    rating: 4.0
  }
];

let nextId = 4;

// GET API - All products
app.get("/api/products", (req, res) => {
  res.json(products);
});

// GET API - Single product
app.get("/api/products/:id", (req, res) => {
  const product = products.find(
    p => p.id === Number(req.params.id)
  );

  if (!product) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  res.json(product);
});

// POST API - Add new product
app.post("/api/products", (req, res) => {
  const { name, price, rating } = req.body;

  if (
    typeof name !== "string" ||
    !name.trim() ||
    !Number.isFinite(Number(price)) ||
    Number(price) <= 0 ||
    !Number.isFinite(Number(rating)) ||
    Number(rating) < 0 ||
    Number(rating) > 5
  ) {
    return res.status(400).json({
      message: "Please provide valid product details"
    });
  }

  const newProduct = {
    id: nextId++,
    name: name.trim(),
    price: Number(price),
    rating: Number(rating)
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
