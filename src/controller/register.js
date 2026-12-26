const Admin = require("../module/adminModule");
const bcrypt = require("bcrypt");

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
        res.status(201).json({ message: "Admin registered successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
};

module.exports = { registerAdmin };