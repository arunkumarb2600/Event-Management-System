const express = require('express');
const app = express();
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const { Timestamp } = require('mongodb');

app.use(bodyParser.json());
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.sendFile("index.html", { root: __dirname + "/public" });
});
app.get("/signup", (req, res) => {
    res.sendFile("signup.html", { root: __dirname + "/public" });
});

app.get("/register", (req, res) => {
    res.sendFile("register.html", { root: __dirname + "/public" });
});

app.get("/log", (req, res) => {
    res.sendFile("log.html", { root: __dirname + "/public" });
});

app.get("/EVENTS", (req, res) => {
    res.sendFile("EVENTS.html", { root: __dirname + "/public" });
});

app.get("/about", (req, res) => {
    res.sendFile("about.html", { root: __dirname + "/public" });
});

app.listen(3000, function() {
    console.log("Server is running at http://localhost:3000");
});

mongoose.connect('mongodb://localhost:27017/eventsdb')
    .then(() => console.log("Connected to MongoDB"))
    .catch(err => console.error("Error connecting to MongoDB:", err));

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));

const signup = mongoose.model('signup', { username: String, password: String });

const User = mongoose.model('User', {
    name: String,
    branch: String,
    semister: String,
    email: String,
    contactNumber: String
});
app.post("/signup", async (req, res) => {
    const { username1, password1 } = req.body;

    try {
        const newsignup = new signup({ username: username1, password: password1 });
        await newsignup.save();
        console.log(" signed up successfully");
        res.redirect("/public/log.html");
    } catch (error) {
        console.error("Error signing up investor:", error);
        res.status(500).send("Error signing up investor");
    }
});
app.post("/login", async (req, res) => {
    const username1 = req.body.username1;
    const password1 = req.body.password1;

    try {
        const Signup = await signup.findOne({ username: username1, password: password1 });
        if (investor) {
            res.sendFile("/public/index.html", { root: __dirname });
        } else {
            res.status(401).send("Invalid username or password");
        }
    } catch (error) {
        console.error("Error during login:", error);
        res.status(500).send("Error during login");
    }
});
app.post("/register", async (req, res) => {
    const { name, branch, semister, email, contactNumber } = req.body;
    console.log("Received registration data:", req.body);

    try {
        const newUser = new User({ name, branch, semister, email, contactNumber });
        await newUser.save();
        console.log("User registered successfully");
        res.redirect("/EVENTS"); // Redirect to the login page
    } catch (error) {
        console.error("Error registering user:", error);
        res.status(500).send("Error registering user");
    }
});



app.get("/tevents", (req, res) => {
    res.sendFile("tevents.html", { root: __dirname + "/public" });
});

app.get("/venue", (req, res) => {
    res.sendFile("venue.html", { root: __dirname + "/public" });
});

