const Post = require("../module/postmodule");
const uploadImage = require("../services/storage.services");

const createPost = async (req, res) => {
    const { title } = req.body;

    console.log("Creating post:", { title, image: req.file });
    
        const imageResult = await uploadImage(req.file.buffer);
        console.log("Image uploaded:", imageResult);

    await Post.create({
        title,
        image: imageResult.url
    });

    res.json({ message: "Post created successfully", post: { title, image: imageResult.url } });
};




module.exports = {
    createPost
};