const express= require("express");
const router= express.Router();

const protect=require("../middleware/authMiddleware")
const createNote= require("../controllers/noteController")

const {registeredUser, loginUser, getProfile}=require("../controllers/authController");

router.post("/register", registeredUser);
router.post("/login", loginUser);
router.get("/profile", protect, getProfile);


module.exports = router;