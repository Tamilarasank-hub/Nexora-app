
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Temporary in-memory users
const users = [
    {
        name: "Admin",
        email: "admin@nexora.com",
        password: "Nexora123",
    },
];

// CREATE ACCOUNT API
app.post("/api/register", (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            message: "All fields are required",
        });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = users.find(
        (user) => user.email === normalizedEmail
    );

    if (existingUser) {
        return res.status(409).json({
            message: "An account with this email already exists",
        });
    }

    const newUser = {
        name: name.trim(),
        email: normalizedEmail,
        password,
    };

    users.push(newUser);

    return res.status(201).json({
        success: true,
        message: "Account created successfully",
        user: {
            name: newUser.name,
            email: newUser.email,
        },
    });
});

// LOGIN API
app.post("/api/login", (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Email and password are required",
        });
    }

    const user = users.find(
        (u) =>
            u.email === email.toLowerCase().trim() &&
            u.password === password
    );

    if (!user) {
        return res.status(401).json({
            message: "Invalid email or password",
        });
    }

    return res.status(200).json({
        success: true,
        message: "Login successful",
        user: {
            name: user.name,
            email: user.email,
        },
    });
});

// Server test
app.get("/", (req, res) => {
    res.send("Nexora API is running");
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
