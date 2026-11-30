import { changepassword, forgot, login, register, verifytoken } from "../controllers/user.controller.js";
import express from "express"
const router = express.Router();

router.post("/register",register)
router.post("/login",login)
router.post("/forgot",forgot)
router.get("/verifytoken",verifytoken)
router.put("/changepassword",changepassword)

export default router