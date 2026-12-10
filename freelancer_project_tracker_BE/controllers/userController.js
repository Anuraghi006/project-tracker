const bcrypt = require('bcrypt')

const User = require('../models/userSchema')

const jwt = require('jsonwebtoken')

exports.register = async(req,res)=>{
    try{
     const{username,email,password,phone} =req.body

        const existingUser = await User.findOne({email})
        if(existingUser){
            return res.status(409).json({message:'user already exists'})
        }

        const encryptedPSWD = await bcrypt.hash(password,10)

        const newUser = await User.create({username,email,password:encryptedPSWD,phone})
        res.status(201).json({message:'registered successfully',newUser})
    }
    catch(err){
    res.status(500).json({message:'server error'})

    }
}

exports.login = async(req,res)=>{
    try{
     const{email,password} = req.body

      const user = await User.findOne({email})
     if(!user){
        return res.status(401).json({message:'inavalid email or password'})
     }

     const checkPSWD = await bcrypt.compare(password, user.password)
    if(!checkPSWD){
        return res.status(401).json({message:'incorrect password'})
    }

    const token = jwt.sign({userId:user._id,role:user.role},process.env.jwtKey,{ expiresIn: '1d' })
    res.status(200).json({message:'login successfull',user,token})
    }
    catch(err){
      res.status(500).json({message:'server error'})

    }
    
}