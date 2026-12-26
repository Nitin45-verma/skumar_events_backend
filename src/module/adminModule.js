const mongoose = require("mongoose")
const { on } = require("./postmodule")

const adminSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        required: true,
        only: ["Admin"]
    }
})

const Admin = mongoose.model("Admin", adminSchema)

module.exports = Admin