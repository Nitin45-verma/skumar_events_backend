const Admin = require("../module/adminModule");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const registerAdmin = async (req, res) => {
    const { name, email, password, role } = req.body;

    try {
        const admin = new Admin({ name, email, password, role });
        if (role !== "admin") {
            return res.status(400).json({ message: "Invalid role" });
        }
        if (await Admin.findOne({ email })) {
            return res.status(400).json({ message: "Admin already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await Admin.create({
            name: name,
            email: email,
            password: hashedPassword,
            role: role
        });

        const token = jwt.sign({ id: admin._id, role: admin.role }, process.env.JWT_SECRET);
        res.cookie("token", token);
        res.status(201).json({ message: "Admin registered successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
};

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

        const token = jwt.sign({ id: admin._id, role: admin.role }, process.env.JWT_SECRET, { expiresIn: "1h" })
        res.cookie("token", token)
        res.status(200).json({message:"Login successful"})
    } catch (error) {
        console.log("Login error:", error)
        res.status(500).json({ message: "Server error" })
    }
}

module.exports = { registerAdmin, Login };