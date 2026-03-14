import { protectedRoute } from "../middlewares/AuthMiddleware.js";
import { getUserInfo } from "../controllers/UserController.js";
import express from "express"

const router = express.Router()

router.get("/", protectedRoute, getUserInfo)

export default router
