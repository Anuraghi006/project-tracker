const express = require('express')

const projectController = require('../controllers/projectController')

const userMiddleware = require('../middleware/userMiddleware')

const projectRouter = express.Router()

projectRouter.post('/api/add-project', userMiddleware, projectController.addProject)
projectRouter.get('/api/view', userMiddleware, projectController.viewProjects)


module.exports = projectRouter