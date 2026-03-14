import pool from "../config/db.js";
export const getProducts = async (req, res) => {
    const store_id = req.user.store_id;
    try {
        const products = await pool.query(`SELECT * FROM products WHERE store_id = $1`, [store_id])
        if (products.rows.length === 0) {
            return res.status(401).json({ success: false, message: "No Products Yet" })
        }
        res.status(200).json({ success: true, data: products.rows })
    } catch (error) {
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}

export const getProduct = async (req, res) => {
    const { id } = req.params;
    const store_id = req.user.store_id;
    try {
        const product = await pool.query(`SELECT * FROM products WHERE product_id = $1 AND store_id = $2`, [id, store_id])
        if (product.rows.length === 0) {
            return res.status(404).json({ success: false, message: "Product Not Found." })
        }
        res.status(200).json({ success: true, data: product.rows[0] })
    } catch (error) {
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}

export const createProduct = async (req, res) => {
    const store_id = req.user.store_id;
    const { name, brand, stock, sale_price, purchase_price, size, expiry_date, sku, barcode } = req.body;
    if (!store_id || !sale_price || !name || !stock) {
        return res.status(400).json({ success: false, message: "These fields are required." })
    }
    try {
        const existingProduct = await pool.query(
            `SELECT * FROM products 
   WHERE store_id = $1
     AND name = $2
     AND brand IS NOT DISTINCT FROM $3
     AND size IS NOT DISTINCT FROM $4`,
            [store_id, name, brand || null, size || null]
        );

        if (existingProduct.rows.length > 0) {
            return res.status(400).json({ success: false, message: "Same product variant already exists." });
        }
        const product = await pool.query(`INSERT INTO products (store_id,name, brand, stock, sale_price, purchase_price, size, expiry_date, sku, barcode)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
            [store_id, name, brand || null, stock, sale_price, purchase_price || null, size || null, expiry_date || null, sku || null, barcode || null])
        res.status(200).json({ success: true, message: "Product added successfully.", data: product.rows[0] })
    }
    catch (error) {
        console.log(`Store : ${store_id}`)
        console.log(`Error : ${error}`)
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}

export const updateProduct = async (req, res) => {
    const { id } = req.params;
    const store_id = req.user.store_id;
    const { name, brand, stock, sale_price, purchase_price, size, expiry_date, sku, barcode } = req.body;
    if (!sale_price || !name || !stock) {
        return res.status(400).json({ success: false, message: "These fields are required." })
    }
    try {
        const product = await pool.query(
            `UPDATE products 
     SET name = $1,
         brand = $2,
         stock = $3,
         sale_price = $4,
         purchase_price = $5,
         size = $6,
         expiry_date = $7,
         sku = $8,
         barcode = $9
     WHERE product_id = $10
     AND store_id = $11
     RETURNING *`,
            [name, brand || null, stock, sale_price, purchase_price || null,
                size || null, expiry_date || null, sku || null, barcode || null, id, store_id]
        )
        res.status(200).json({ success: true, message: "Product Updated successfully.", data: product.rows[0] })
    }
    catch (error) {
        console.log(`Store : ${store_id}`)
        console.log(`Error : ${error}`)
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}

export const deleteProduct = async (req, res) => {
    const { id } = req.params;
    const store_id = req.user.store_id;

    try {
        const existingProduct = await pool.query(`SELECT * FROM products WHERE product_id = $1 AND store_id = $2`, [id, store_id])
        if (existingProduct.rows.length === 0) {
            return res.status(404).json({ success: false, message: "Product Not Found." })
        }
        const product = await pool.query(`DELETE FROM products
             WHERE product_id = $1 AND store_id = $2  RETURNING *`,
            [id, store_id])
        res.status(200).json({ success: true, message: "Product deleted successfully.", data: product.rows[0] })
    }
    catch (error) {
        console.log(`Error : ${error}`)
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}

