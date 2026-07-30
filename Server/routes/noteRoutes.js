const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { createNote, getAllNotes } = require("../controllers/noteController");

router.post("/", protect, createNote);
router.get("/", protect, getAllNotes)

module.exports = router;