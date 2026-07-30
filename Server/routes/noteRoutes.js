const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { createNote, getAllNotes, getNoteById } = require("../controllers/noteController");

router.post("/", protect, createNote);
router.get("/", protect, getAllNotes);
router.get("/:id", protect, getNoteById);

module.exports = router;