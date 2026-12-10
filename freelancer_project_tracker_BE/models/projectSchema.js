const mongoose = require('mongoose')

const projectSchema = new mongoose.Schema({
    projectname:{
        type:String,
        required:true
    },
     programminglanguage: {
        type: String,
        required: true,
    },
   
})

module.exports = mongoose.model('Project',projectSchema)