const mongoose = require('mongoose')

const Project = require('../models/projectSchema')

exports.addProject = async(req,res)=>{
  try{
   const{projectname,programminglanguage} = req.body

   const newProject = await Project.create({projectname,programminglanguage})
   res.status(201).json({message:'registered successfully',newProject})

  }
  catch(err){
    res.status(500).json({message:'server error',err})

  }
}

exports.viewProjects = async (req, res) => {
    try {
        const allProjects = await Project.find();
        res.status(200).json(allProjects);
    } catch (err) {
        res.status(500).json({ message: "server error", err });
    }
};