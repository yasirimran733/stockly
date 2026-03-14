import express from "express"
import dotenv from "dotenv"
import helmet from "helmet"
import morgan from "morgan"
import AuthRoutes from "./routes/AuthRoutes.js"
import ProductRoutes from "./routes/ProductRoutes.js"
import UserRoutes from "./routes/UserRoutes.js"
import pool from "./config/db.js"
import cors from "cors"
dotenv.config()

const PORT = process.env.PORT || 5000

const app = express()
app.use(cors())
app.use(helmet())
app.use(morgan("dev"))
app.use(express.json())

app.use("/api/auth", AuthRoutes);
app.use("/api/products", ProductRoutes);
app.use("/api/user",UserRoutes);


app.get("/api/users", async (req, res) => {
    try {
        const users = await pool.query(`SELECT * FROM users`);
        res.status(200).json({ data: users.rows })
    } catch (error) {
        console.error("Signup error:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
})

app.get("/api/stores", async (req, res) => {
    try {
        const stores = await pool.query(`SELECT * FROM stores`);
        res.status(200).json({ data: stores.rows })
    } catch (error) {
        console.error("Signup error:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
})
app.listen(PORT, () => {
    console.log(`Server is running at ${PORT}`)
})