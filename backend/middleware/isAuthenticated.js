import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { User } from "../models/userModel.js";
const isAuthenticated = async(req,res,next) => {
  try {
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({message:"User not authenticated."})
    };
    const decode = jwt.verify(token,process.env.JWT_SECRET_KEY);
    if(!decode){
        return res.status(401).json({message:"Invalid token"});
    };
    const userDetails= await User.findOne(
      {
        _id:decode.userId
      }
    )
    req.id = userDetails;
    next();
  } catch (error) {
    console.log(`error at isAuthMid ${error.message}`);
  }
};
export default isAuthenticated;

