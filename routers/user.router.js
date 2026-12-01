import { changepassword, forgot, login, register, verifytoken } from "../controllers/user.controller.js";
import express from "express"
import { authMiddleware } from "../middleware/auth.middleware.js";
const router = express.Router();

router.post("/register",register)
router.post("/login",login)
router.post("/forgot",forgot)
router.get("/verifytoken",authMiddleware, verifytoken)
router.put("/changepassword",authMiddleware,changepassword)

export default router