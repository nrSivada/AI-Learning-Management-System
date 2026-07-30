const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {uploadPDF, askPDFQuestion, generatePDFQuiz, generatePDFFlashcards, generatePDFMindMap} = require("../controllers/pdfController");

router.post("/upload", protect, upload.single("pdf"), uploadPDF);
router.post("/ask", protect, upload.single("pdf"), askPDFQuestion);
router.post("/quiz", protect, upload.single("pdf"), generatePDFQuiz);
router.post("/flashcards", protect, upload.single("pdf"), generatePDFFlashcards);
router.post("/mindmap", protect,upload.single("pdf"), generatePDFMindMap);


module.exports = router;