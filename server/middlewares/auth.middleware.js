import mongoose from "mongoose";
import User from '../models/user.model.js'
import jwt from 'jsonwebtoken'

export const authMiddleware = async (req, res, next) => {
    try {
        const token = req.cookies?.token;

        if (!token) return res.status(401).json({ message: "Unauthorised : Token N/A" })

        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

        const user = User.find({email : decoded.email }).select("-password"); //return user but exclude the password

        if (!user) return res.status(400).json({ message: "User not found" });

        req.user = user;
        next();
    }catch(err){    
        res.status(401).json({message : "Invalid token"})
    }
}

