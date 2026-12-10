const jwt = require('jsonwebtoken')

const userMiddleware = (req, res, next) => {
    const header = req.headers.authorization || ''
    const [scheme, token] = header.split(' ')

    try {
        const decoded = jwt.verify(token, process.env.jwtKey)
        req.user = { userId: decoded.userId }
        next()
    } catch (err) {
        return res.status(401).json({ message: 'invalid or expired token' })
    }
}

module.exports = userMiddleware