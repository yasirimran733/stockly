import pool from "../config/db.js"
export const getUserInfo = async (req, res) => {
    const user_id = req.user.user_id;
    try {
        const user = await pool.query(`SELECT * FROM users WHERE user_id = $1`, [user_id])
        if (user.rows.length === 0) {
            return res.status(400).json({ success: false, message: "User does not Exist" });
        }
        res.status(200).json({ success: true, message: "User is returned successfully.", data: user.rows[0] });
    }
    catch (error) {
        console.error("User error:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}