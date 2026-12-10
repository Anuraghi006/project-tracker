const express = require('express')

const UserController  = require('../controllers/userController')

const userRouter = express.Router()

userRouter.post('/api/register',UserController.register)
userRouter.post('/api/login',UserController.login)

module.exports = userRouter