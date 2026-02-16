const express = require("express")
const bcrypt = require("bcryptjs")
const UserModel = require("../../models/usermodel")
const jwt = require("jsonwebtoken")

const router = express.Router()

router.post("/login", async (req, res) => {
    try {
        const body = req.body

        const existing = await UserModel.find({
            userName: body.userName
        })

        if (existing && existing.length > 0) {
            const isCorrectPassword = await bcrypt.compare(body.password, existing[0].password)
            if (isCorrectPassword) {

                const token = await jwt.sign({ ...existing[0] }, "Authentication_Class_Created_Project")

                res.json({
                    user: existing[0],
                    token: token
                })
            } else {
                res.send("Invalid UserName and Password")
            }
        } else {
            res.send("No user Found with this user name")
        }


    } catch (error) {
        console.log(error)
        res.json(error)
    }
})

router.post("/signup", async (req, res) => {
    try {
        const body = req.body

        const hashPassword = await bcrypt.hashSync(body.password, 10)
        console.log(hashPassword)

        const existing = await UserModel.find({
            userName: body.userName
        })

        if (existing && existing.length > 0) {
            res.send("user with this username already exist")
        } else {
            const User = new UserModel({
                ...body,
                password: hashPassword
            })

            User.save().then((result) => {
                res.json({
                    user: result
                })
            })
        }


    } catch (error) {
        console.log(error)
        res.json(error)
    }
})


module.exports = router