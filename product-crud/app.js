const methodOverride = require("method-override");
const express = require("express");
const app = express();
app.use(methodOverride("_method"));
const PORT = 3000;

// Template engine
app.set("view engine", "ejs");

// Form data read karne ke liye
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Temporary product data
let products = [
  {
    id: 1,
    name: "Laptop",
    price: 55000,
    description: "High performance laptop"
  },
  {
    id: 2,
    name: "Mobile",
    price: 20000,
    description: "Android smartphone"
  }
];

let nextId = 3;

// READ - All products
app.get("/", (req, res) => {
  res.render("index", { products });
});

// READ - Single product (REST API)
app.get("/products/:id", (req, res) => {
  const product = products.find(
    p => p.id === Number(req.params.id)
  );

  if (!product) {
    return res.status(404).send("Product not found");
  }

  res.json(product);
});

// CREATE - Add product
app.post("/products", (req, res) => {
  const { name, price, description } = req.body;

  const newProduct = {
    id: nextId++,
    name,
    price: Number(price),
    description
  };

  products.push(newProduct);

  res.redirect("/");
});

// UPDATE - Show edit form
app.get("/products/:id/edit", (req, res) => {
  const product = products.find(
    p => p.id === Number(req.params.id)
  );

  if (!product) {
    return res.status(404).send("Product not found");
  }

  res.render("edit", { product });
});

// UPDATE - Save edited product
app.put("/products/:id", (req, res) => {
  const product = products.find(
    p => p.id === Number(req.params.id)
  );

  if (!product) {
    return res.status(404).send("Product not found");
  }

  const { name, price, description } = req.body;

  product.name = name;
  product.price = Number(price);
  product.description = description;

  res.redirect("/");
});

// DELETE - Remove product
app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const productExists = products.some(p => p.id === id);

  if (!productExists) {
    return res.status(404).send("Product not found");
  }

  products = products.filter(p => p.id !== id);

  res.redirect("/");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
