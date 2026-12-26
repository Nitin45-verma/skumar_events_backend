const express = require("express");
const multer = require("multer");
const { createPost } = require("../controller/postApi");
const { getPost } = require("../controller/getApi");
const { Login } = require("../controller/adminLogin");
const { registerAdmin } = require("../controller/register");
const authMiddleware = require("../middleware/auth");
const Routes = express.Router();


const upload = multer({ storage: multer.memoryStorage() });

Routes.post("/post", upload.single("image"), createPost);
Routes.get("/data", getPost);
Routes.post("/login", Login);
Routes.post("/register", registerAdmin);

module.exports = Routes;
