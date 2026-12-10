require('dotenv').config()

require('./config/db')

const express = require('express')

const cors = require('cors')

const server = express()

const userRoute = require('./routes/userRoute')

const projectRoute = require('./routes/projectRoute')

server.use(cors())

server.use(express.json())

server.use(userRoute)

server.use(projectRoute)

server.get('/',(req,res)=>{
    res.send('server running')
})

const PORT = process.env.PORT || 3000

server.listen(PORT,()=>{
    console.log('server running on port 3000');
    
})