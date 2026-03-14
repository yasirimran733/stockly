import { protectedRoute } from "../middlewares/AuthMiddleware.js";
import { getProducts, getProduct, createProduct, deleteProduct, updateProduct } from "../controllers/ProductContoller.js";
import express from "express";

const router = express.Router();

router.get("/", protectedRoute, getProducts);
router.get("/:id", protectedRoute, getProduct);
router.post("/", protectedRoute, createProduct);
router.put("/:id", protectedRoute, updateProduct);
router.delete("/:id", protectedRoute, deleteProduct);


export default router;