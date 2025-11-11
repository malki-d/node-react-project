const User = require("../Models/User")
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const login = async (req, res) => {
    const { username, password } = req.body
    if (!username || !password)
        return res.status(400).json({ message: 'All fields are required' })
    const user = await User.findOne({ username: username }).lean()
    if (!user)
        return res.status(401).send("go to register")
    const match = await bcrypt.compare(password, user.password)
    if (!match)
        return res.status(401).json({ message: 'Unauthorized' })
    const userInfo = { _id: user._id, name: user.name, roles: user.roles, username: user.username, email: user.email }
    const accessToken = jwt.sign(userInfo, process.env.ACCESS_TOKEN_SECRET)
    res.json({ accessToken: accessToken })
}
const register = async (req, res) => {
    const { username, password, name, email, phone, roles } = req.body
    if (!name || !username || !password)
        return res.status(400).json({ message: 'All fields are required' })
    const duplicate = await User.findOne({ username: username }).lean()
    if (duplicate) {
        return res.status(409).json({ message: "Duplicate username" })
    }
    const hashedPwd = await bcrypt.hash(password, 10)
    const user = await User.create({ username, password: hashedPwd, name, email, phone, roles })
    if (user) {
        return res.status(201).json({ message: `New user ${user.username}created` })
    } else {
        return res.status(400).json({ message: 'Invalid user received' })
    }
}
module.exports = { login, register }