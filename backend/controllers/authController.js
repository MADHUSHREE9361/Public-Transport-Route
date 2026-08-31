const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async(req,res)=>{

    try{

        const {name,email,password}=req.body;

        const hashedPassword=await bcrypt.hash(password,10);

        const user=await User.create({

            name,
            email,
            password:hashedPassword

        });

        res.status(201).json(user);

    }

    catch(error){

        res.status(500).json({

            message:error.message

        });

    }

};

const login=async(req,res)=>{

    try{

        const {email,password}=req.body;

        const user=await User.findOne({email});

        if(!user){

            return res.status(400).json({

                message:"User Not Found"

            });

        }

        const match=await bcrypt.compare(password,user.password);

        if(!match){

            return res.status(400).json({

                message:"Invalid Password"

            });

        }

        const token=jwt.sign(

            {

                id:user._id

            },

            "smarttransport",

            {

                expiresIn:"1d"

            }

        );

        res.json({

            token,

            user

        });

    }

    catch(error){

        res.status(500).json({

            message:error.message

        });

    }

};

module.exports={

    register,

    login

};
