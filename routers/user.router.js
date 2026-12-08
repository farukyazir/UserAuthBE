import { changepassword, forgot, getProfile, login, register, verifyAdmin, verifytoken } from "../controllers/user.controller.js";
import express from "express"
import { authMiddleware } from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/authorize.middleware.js";
const router = express.Router();

router.post("/register",register)
router.post("/login",login)
router.post("/forgot",forgot)
router.get("/verifytoken",authMiddleware, verifytoken)
router.put("/changepassword",authMiddleware,changepassword)
router.get("/profile",authMiddleware,getProfile)
router.get("/verifyadmin",authMiddleware,authorize("admin"),verifyAdmin)
export default router