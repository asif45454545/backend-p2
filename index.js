// const express = require("express")
// const connectDB = require("./config/db")

// const App = express()

// App.get("/", (req, res) => {
//     res.send("welcome")
// })

// connectDB().then(() => {
//     App.listen(5000, () => {
//         console.log("Server Started")
//     })
// }).catch((err) => {
//     console.log(err)
// })

require()
const express = require("express")
const connectDB = require("./config/db")
const AuthRoute = require("./routers/auth/auth")

const App = express()
App.use(express.json())


App.get("/", (req, res) => {
    res.send("Welcome")
})

App.use("/auth", AuthRoute)


connectDB().then(() => {
    App.listen(5000, () => {
        console.log("Server Started")
    })
}).catch((err) => {
    console.log(err)
})