
const User = require('../models/userModel')

// password hide
const bcrypt = require('bcrypt')

const saltround = 10

// require jwt (1)
const jwt = require('jsonwebtoken')

const registeruser = async (req, res) => {
    const { name, phnnumber, email, password } = req.body


    try {
        const user = await User.findOne({ email })
        if (user) {
            return res.status(400).json({ msg: "alrdy exist" })
        }
        // hash encrypted
        const hashedpassword = await bcrypt.hash(password, saltround)

        // user enter chyunnath
        const userdata = await new User({
            name,
            phnnumber,
            email,
            // hashing the password
            password: hashedpassword
        })
        await userdata.save()

        res.status(201).json({ msg: "user created successfully", data: userdata })

    } catch (error) {
        res.status(501).json({ msg: "server error" })
    }

}

const login = async (req, res) => {
    const { email, password } = req.body

    try {
        const user = await User.findOne({ email })

        if (!user) {
            return res.status(400).json({ msg: "invalid email" })
        }
        const matchPassword = await bcrypt.compare(password, user.password)
        if (!matchPassword) {

            return res.status(400).json({ msg: "invalid password" })
        }

        // sign token generate chyunna method(2)
        // userinte id kittiyale user data varu that is called payload
        //pathil sercret key set chyunu
        // setting 1hr kazhinj expire avnm
        // name thanne varan vndi user name kodkn idik shesham
        const token = jwt.sign({id:user._id,name:user.name}, process.env.SECRET_KEY,{expiresIn:'1h'})

        // token:token token kaanan
        // manuvelly token edth add avanm
        return res.status(201).json({ msg: "login success",token:token })

    } catch (err) {

        res.status(501).json({ msg: "server error" })
    }
}

module.exports = { registeruser, login }