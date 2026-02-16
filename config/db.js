const mongoose = require("mongoose")

const connectDB = () => {
    return new Promise((resolve, reject) => {
        mongoose.connect(process)
            // mongoose.connect("mongodb://asifakhter456:asifakhter456@cluster0.x7b755a.mongodb.net:27017/test",
            .then(() => {

                resolve()
            })
            .catch((err) => {
                reject(err)
            })
    })
}

module.exports = connectDB


