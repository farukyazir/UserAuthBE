import dotenv from "dotenv"
import jwt from "jsonwebtoken"
import User from "../models/user.schema.js";
dotenv.config()


export const authMiddleware = async (req,res,next)=>{
    const token = req.headers.authorization?.split(" ")[1];
      try {
        if (!token) {
          return res.status(401).json({
            message: "token is missing",
          });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id);
        if (!user) {
          return res.status(404).json({
            message: "user not found",
          });
        }
        req.user=user;
        next();

      } catch (error) {
        return res.status(401).json({
          message:"invalid or expired token"
        });
      }
}