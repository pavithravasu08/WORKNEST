
const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Mock User Storage
let users = [
    {
        name: "Pavithra",
        email: "demo@worknest.com",
        password: "work123"
    }
];

// Test API
app.get("/", (req, res) => {
    res.send("WORKNEST Server is running!");
});

// Registration API
app.post("/register", (req, res) => {

    const { name, email, password } = req.body;

    // Check empty fields
    if (!name || !email || !password) {
        return res.status(400).json({
            message: "Please fill all fields"
        });
    }

    // Check existing user
    const existingUser = users.find(
        user => user.email === email
    );

    if (existingUser) {
        return res.status(409).json({
            message: "Email already registered"
        });
    }

    // Create new user
    const newUser = { name, email, password };

    users.push(newUser);

    res.status(201).json({
        message: "Registration successful!"
    });
});

// Login API
app.post("/login", (req, res) => {

    const { email, password } = req.body;

    // Check empty fields
    if (!email || !password) {
        return res.status(400).json({
            message: "Please enter email and password"
        });
    }

    // Find user
    const user = users.find(
        user => user.email === email &&
                user.password === password
    );

    if (!user) {
        return res.status(401).json({
            message: "Invalid email or password"
        });
    }

    res.status(200).json({
        message: "Login successful!",
        user: {
            name: user.name,
            email: user.email
        }
    });
});

// Start Server
const port = 5000;

app.listen(port, () => {
    console.log(`WORKNEST server running on port ${port}`);
});
