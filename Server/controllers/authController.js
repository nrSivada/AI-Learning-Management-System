const User= require("../models/User");
const bcrypt= require("bcryptjs");
const jwt= require("jsonwebtoken");

const registeredUser= async(req,res)=>{
    try{
        const{name, email, password}= req.body;

        if(!name || !email || !password){
            return res.status(400).send({
                message:"All fields are required."
            })
        }

        const existingUser = await User.findOne({email});

        if(existingUser){
            return res.status(400).send({
                message: "Email already registered."
            })
        }

        const hashedPassword= await bcrypt.hash(password,10);

        const newUser=await User.create({
            name,
            email,
            password: hashedPassword,
        });

        res.status(201).send({
            success: true,
            message: "User registered successfully.",
            user:{
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
            },
        });
    }
    catch(error){
        res.status(500).send({
            message: "Server error."
        });
    }

};

const loginUser= async(req, res) =>{
    try{
        const{email, password}= req.body;

        if(!email || !password){
            return res.status(400).send({
                message: "Email and Password are required."
            })
        }

        const user= await User.findOne({email})

        if(!user){
            return res.status(400).send({
                message: "Invalid Email or Password."
            })
        }

        const isMatch= await bcrypt.compare(password, user.password);

        if(!isMatch){
            return res.status(400).send({
                message: "Invalid Email or Password."
            })
        }

        const token= jwt.sign(
            {
                id: user._id,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d",
            }
        );

        res.status(200).send({
            success: true,
            message: "Login successfully",
            token,
            user:{
                id: user._id,
                name: user.name,
                email: user.email,
            },
        })
    }
    catch(error){
        console.log(error);

        res.status(500).send({
            message: "Server failed."
        });
    }
};



const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    res.status(200).json({
      success: true,
      user,
    });

  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {registeredUser, loginUser, getProfile,};