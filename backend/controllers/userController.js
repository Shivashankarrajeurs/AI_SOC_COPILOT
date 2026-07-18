import User from '../models/User.js';
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


export const registerUser = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        if (!name || !email || !password) {

            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });

        }

        // Password validation
        const passwordRegex = /^(?=(?:.*\d){3,})(?=.*[!@#$%^&*(),.?":{}|<>]).{6,}$/;

        if (!passwordRegex.test(password)) {

            return res.status(400).json({
                success: false,
                message: "Password must be at least 6 characters long and contain at least 3 digits and 1 special character."
            });

        }

        const existsUser = await User.findOne({ email });

        if (existsUser) {

            return res.status(409).json({
                success: false,
                message: "Email already exists."
            });

        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            name,
            email,
            password: hashedPassword
        });

        return res.status(201).json({
            success: true,
            message: "Registration successful."
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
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