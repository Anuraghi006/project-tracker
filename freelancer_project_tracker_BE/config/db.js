const mongoose = require('mongoose')

mongoose.connect(process.env.connectionString).then(()=>{
    console.log('db connected');
    
})
.catch(err=>{
console.log('connection error',err);

})