const admin = (req, res, next) => {
    console.log(req.user.roles)
    if (req.user.roles == "Admin")
        next()
    else res.send("no")
}
module.exports = admin