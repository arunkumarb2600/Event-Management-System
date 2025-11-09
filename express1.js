const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

mongoose
  .connect("mongodb://localhost:27017/eventsDB")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Error connecting to MongoDB:", err));

const db = mongoose.connection;
db.on("error", console.error.bind(console, "MongoDB connection error:"));

// Schema and Model Definitions
const signupSchema = new mongoose.Schema({
  username: String,
  password: String,
});
const Signup = mongoose.model("Signup", signupSchema);

const userSchema = new mongoose.Schema({
  name: String,
  address: String,
  time: String,
  date: String,
  contactNumber: String,
  email: String,
  eventType: String,
});
const User = mongoose.model("User", userSchema);

const paymentSchema = new mongoose.Schema({
  name: String,
  paymentRef: String,
  amount: Number,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});
const Payment = mongoose.model("Payment", paymentSchema);

// Routes
app.get("/", (req, res) => {
  res.sendFile("index.html", { root: path.join(__dirname, "public") });
});

app.get("/signup", (req, res) => {
  res.sendFile("signup.html", { root: path.join(__dirname, "public") });
});

app.get("/register", (req, res) => {
  res.sendFile("register.html", { root: path.join(__dirname, "public") });
});
app.post("/payment", async (req, res) => {
  const { name, paymentRef, amount } = req.body;
  console.log("Received payment data:", req.body);

  try {
    const newPayment = new Payment({ name, paymentRef, amount });
    await newPayment.save();
    console.log("Payment saved successfully");
    res.status(200).send("Payment saved successfully");
  } catch (error) {
    console.error("Error saving payment:", error);
    res.status(500).send("Failed to save payment");
  }
});

app.get("/log", (req, res) => {
  res.sendFile("log.html", { root: path.join(__dirname, "public") });
});

app.get("/EVENTS", (req, res) => {
  res.sendFile("EVENTS.html", { root: path.join(__dirname, "public") });
});

app.get("/about", (req, res) => {
  res.sendFile("about.html", { root: path.join(__dirname, "public") });
});

app.post("/signup", async (req, res) => {
  const { username1, password1 } = req.body;
  console.log("Received signup data:", req.body);

  try {
    const newsignup = new Signup({ username: username1, password: password1 });
    await newsignup.save();
    console.log("Signed up successfully");
    res.redirect("/log");
  } catch (error) {
    console.error("Error signing up user:", error);
    res.status(500).send("Error signing up user");
  }
});

app.post("/login", async (req, res) => {
  const { username1, password1 } = req.body;
  console.log("Received login data:", req.body);

  try {
    const user = await Signup.findOne({
      username: username1,
      password: password1,
    });
    if (user) {
      res.sendFile("index.html", { root: path.join(__dirname, "public") });
    } else {
      res.status(401).send("Invalid username or password");
    }
  } catch (error) {
    console.error("Error during login:", error);
    res.status(500).send("Error during login");
  }
});

app.post("/register", async (req, res) => {
  const { name, date, email, contactNumber, time, address, eventType } =
    req.body;
  console.log("Received registration data:", req.body);

  try {
    const newUser = new User({
      name,
      date,
      email,
      contactNumber,
      time,
      address,
      eventType,
    });
    await newUser.save();
    console.log("User registered successfully");
    res.status(200).send("User registered successfully");
  } catch (error) {
    console.error("Error registering user:", error);
    res.status(500).send("Error registering user");
  }
});

app.get("/tevents", (req, res) => {
  res.sendFile("tevents.html", { root: path.join(__dirname, "public") });
});

app.get("/venue", (req, res) => {
  res.sendFile("venue.html", { root: path.join(__dirname, "public") });
});

// Start Server
app.listen(3000, () => {
  console.log("Server is running at http://localhost:3000");
});
