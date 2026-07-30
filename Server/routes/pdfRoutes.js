const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {uploadPDF, askPDFQuestion} = require("../controllers/pdfController");

router.post("/upload", protect, upload.single("pdf"), uploadPDF);
router.post("/ask", protect, upload.single("pdf"), askPDFQuestion)

module.exports = router;