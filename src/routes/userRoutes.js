const express = require("express");
const multer = require("multer");
const { createPost } = require("../controller/postApi");
const { getPost } = require("../controller/getApi");
const { registerAdmin , Login } = require("../controller/register");
const authMiddleware = require("../middleware/auth");
const Routes = express.Router();


const upload = multer({ storage: multer.memoryStorage() });

Routes.post("/post",  authMiddleware, upload.single("image"),createPost);
Routes.get("/data", authMiddleware, getPost);
Routes.post("/login", Login);
Routes.post("/register", registerAdmin);

module.exports = Routes;
