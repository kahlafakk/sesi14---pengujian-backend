const express = require('express')
const jwt = require('jsonwebtoken')

const app = express()
app.use(express.json())

const SECRET = 'jwt_secret_key'

// authentication (login)
app.post('/login', (req, res) => {
  const { username } = req.body

  if (!username) {
    return res.status(400).json({
      message: 'Username is required'
    })
  }

  const token = jwt.sign(
    { username: username, role: 'user' },
    SECRET,
    { expiresIn: '1h' }
  )

  res.json({
    message: 'Login successful',
    token: token
  })
})

// authorisation middleware
function verifyToken(req, res, next) {
  const header = req.headers['authorization']

  if (!header) {
    return res.status(401).json({
      message: 'Token required'
    })
  }

  const token = header.split(' ')[1]

  jwt.verify(token, SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({
        message: 'Invalid token'
      })
    }

    req.user = user
    next()
  })
}

// protected route
app.get('/profile', verifyToken, (req, res) => {
  res.json({
    message: 'Access granted',
    user: req.user
  })
})

module.exports = app