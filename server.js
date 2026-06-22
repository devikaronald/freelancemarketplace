const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());

// PostgreSQL connection
const pool = new Pool({
    host: "localhost",
    port: 5432,
    user: "postgres",
    password: "postgres",
    database: "freelancemarketplace"
});

// SIMPLE TEST ROUTE
app.get("/", (req, res) => {
    res.send("Server is working");
});

// DB TEST ROUTE
app.get("/test-db", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).send(err.message);
    }
});
app.post("/api/register", async (req, res) => {
    const { name, email, password, role } = req.body;

    try {
        const result = await pool.query(
            "INSERT INTO users (name, email, password, role) VALUES ($1,$2,$3,$4) RETURNING *",
            [name, email, password, role]
        );

        res.json({ message: "User created", user: result.rows[0] });
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Error registering user");
    }
});
app.listen(5000, () => {
    console.log("Server running on port 5000");
});