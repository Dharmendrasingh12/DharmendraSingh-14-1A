
const express = require("express");

const app = express();
const PORT = 3000;

// Set EJS as template engine
app.set("view engine", "ejs");

// Middleware to read form data
app.use(express.urlencoded({ extended: true }));

// Temporary student data
let students = [
  { id: 1, name: "Rahul", course: "BCA" },
  { id: 2, name: "Priya", course: "B.Tech" },
  { id: 3, name: "Aman", course: "MCA" }
];

// Route 1: GET - Home page
app.get("/", (req, res) => {
  res.render("index");
});

// Route 2: GET - Display all students
app.get("/students", (req, res) => {
  res.render("students", { students });
});

// Route 3: GET - Show add student form
app.get("/students/add", (req, res) => {
  res.render("add-student");
});

// Route 4: POST - Add new student
app.post("/students", (req, res) => {
  const { name, course } = req.body;

  if (!name || !course) {
    return res.send("Please enter student name and course.");
  }

  const newStudent = {
    id: students.length + 1,
    name,
    course
  };

  students.push(newStudent);

  res.redirect("/students");
});

// Route 5: GET - About page
app.get("/about", (req, res) => {
  res.render("about");
});

// Route 6: GET - Contact page
app.get("/contact", (req, res) => {
  res.render("contact");
});

// Route 7: POST - Contact form submission
app.post("/contact", (req, res) => {
  const { message } = req.body;

  res.send(`
    <h1>Thank you!</h1>
    <p>Your message has been received.</p>
    <a href="/">Back to Home</a>
  `);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
