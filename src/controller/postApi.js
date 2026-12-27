const Post = require("../module/postmodule");
const uploadImage = require("../services/storage.services");

const createPost = async (req, res) => {
    const { id, role } = req.user;
    const { title } = req.body;

    console.log("Creating post:", { title, image: req.file });
    if (role !== "admin") {
        return res.status(403).json({ message: "Forbidden" });
    }
    if (!req.file) {
        return res.status(400).json({ message: "No image uploaded" });
    }

    const imageResult = await uploadImage(req.file.buffer);
    console.log("Image uploaded:", imageResult);

    await Post.create({
        title,
        image: imageResult.url,
        adminId: id
    });

    res.json({ message: "Post created successfully", post: { title, image: imageResult.url } });
};




module.exports = {
    createPost
};