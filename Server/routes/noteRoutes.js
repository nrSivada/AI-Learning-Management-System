const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { createNote } = require("../controllers/noteController");

router.post("/", protect, createNote);

module.exports = router;