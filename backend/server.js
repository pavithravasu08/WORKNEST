
const express = require("express");
const cors = require("cors");

const app = express();

// Allowed frontend URLs
const allowedOrigins = [
    "http://localhost:5173",
    "https://worknest-1ccu.vercel.app",
    process.env.FRONTEND_URL
].filter(Boolean);

// CORS configuration
app.use(cors({
    origin: function (origin, callback) {

        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Origin not allowed by CORS"));
        }
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
    optionsSuccessStatus: 204
}));

app.use(express.json());

// Demo account
const users = [
    {
        name: "Pavithra",
        email: "demo@worknest.com",
        password: "work123"
    }
];

// Home API
app.get("/", (req, res) => {
    res.json({
        message: "WORKNEST API is running successfully!"
    });
});

// Login API
app.post("/login", (req, res) => {

    const { email, password } = req.body;

    const user = users.find(
        user =>
            user.email === email &&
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

// Registration API
app.post("/register", (req, res) => {

    return res.status(501).json({
        message: "Registration requires persistent database storage. Please use the demo login."
    });
});

// Local development server
if (require.main === module) {

    const PORT = 5000;

    app.listen(PORT, () => {
        console.log(`WORKNEST server running on port ${PORT}`);
    });

}

// Export for Vercel
module.exports = app;
