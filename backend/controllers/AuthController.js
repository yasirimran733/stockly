import bcrypt from "bcrypt";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import pool from "../config/db.js";

dotenv.config();

export const signup = async (req, res) => {
    const { first_name, last_name, store_name, email, password, role } = req.body;
    try {
        if (!first_name || !store_name || !email || !password) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        const existingUser = await pool.query(
            "SELECT * FROM users WHERE email = $1", [email]
        );

        if (existingUser.rows.length !== 0) {
            return res.status(400).json({ success: false, message: "User already Exists.Try another Email" });
        }

        const hashPassword = await bcrypt.hash(password, 10);

        const user = await pool.query(
            `INSERT INTO users 
          (first_name,last_name,store_name,email,password,role)
        VALUES ($1,$2,$3,$4,$5,$6)
         RETURNING *`,
            [first_name, last_name, store_name, email, hashPassword, role]
        );
        const store = await pool.query(
            `INSERT INTO stores 
          (user_id,name)
          VALUES ($1,$2)
            RETURNING *`,
            [user.rows[0].user_id, store_name]
        );

        const secretKey = process.env.JWT_TOKEN;
        const token = jwt.sign({ user_id: user.rows[0].user_id, store_id: store.rows[0].store_id }, secretKey, { expiresIn: '7d' })
        res.status(200).json({ success: true, message: "User is registered successfully.", data: user.rows[0], token: token });
    } catch (error) {
        console.error("Signup error:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};


export const login = async (req, res) => {
    const { email, password, role } = req.body;
    try {
        const user = await pool.query(
            `SELECT * FROM users WHERE email = $1`,
            [email]
        );
        if (user.rows.length === 0) {
            return res.status(400).json({ success: false, message: "User does not Exists with this email" });
        }
        const isMatch = await bcrypt.compare(password, user.rows[0].password)
        if (!isMatch) {
            return res.status(400).json({ success: false, message: "Wrong password. Try again." });
        }
        if (user.rows[0].role !== role) {
            return res.status(400).json({ success: false, message: "User does not have email for this role" });
        }
        const store = await pool.query(`SELECT * FROM stores WHERE user_id = $1`, [user.rows[0].user_id])
        const secretKey = process.env.JWT_TOKEN;
        const token = jwt.sign({ user_id: user.rows[0].user_id, store_id: store.rows[0].store_id }, secretKey, { expiresIn: '7d' })
        res.status(200).json({ success: true, message: "User is logged in successfully.", data: user.rows[0], token: token });
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}

