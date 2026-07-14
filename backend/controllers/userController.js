import User from '../models/User.js';
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


export const registerUser=async(req,res)=>{
       try{
        const {name,email,password}=req.body;
         if(!name || !email || !password ){
            res.status(400).json({
                success:false,
                message:"All fields required"
            });
         }

         const existsuser=await User.findOne({email});

         if (existsuser){
            res.status(409).json({
                success:false,
                message:"email already exists"
            });
         }
         const hashedpassword=await bcrypt.hash(password,10);
         const user=await User.create({
            name,email,password:hashedpassword
         });

         res.status(200).json({
            success:true,
            message:"registration successfull"
         });

}catch(error){
     res.status(400).json({
        success:false,
        message:error.message
     });
}

};


export const loginUser=async(req,res)=>{
    try{ 
    const {email,password}=req.body;

     if(!email || !password){
        res.status(400).json({
            success:false,
            message:"email and password required"
        });}

      const user=await User.findOne({email});

      if(!user){
        res.status(400).json({
            success:false,
            message:"user does not exists"
        });

      }
        const match=await bcrypt.compare(password,user.password);
       if (!match) {
            return res.status(401).json({
                success: false,
                message: "Invalid Password"
            });
        }

        const token=await jwt.sign({id:user._id},process.env.JWT_KEY,{expiresIn:"7d"});

        res.status(200).json({
            success:true,
            message:"Login successfull",
            data:user,
            token
        });

     
    
    }catch(error){

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};