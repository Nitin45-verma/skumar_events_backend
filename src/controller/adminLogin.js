const Admin = require("../module/adminModule")
const jwt = require("jsonwebtoken")
bcrypt = require("bcrypt")

const Login = async (req, res) => {
    const { email, password } = req.body

    try {
        const admin = await Admin.findOne({ email })
        if (!admin) {
            return res.status(404).json({ message: "Admin not found" })
        }

        const isMatch = await bcrypt.compare(password, admin.password)
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials" })
        }

        const token = jwt.sign({ id: admin._id, role: admin.Role }, process.env.JWT_SECRET, { expiresIn: "1h" })
        res.status(200).json({ token })
    } catch (error) {
        console.log("Login error:", error)
        res.status(500).json({ message: "Server error" })
    }
}

module.exports = { Login }
