const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
    uploadPDF
} = require("../controllers/pdfController");

router.post(
    "/upload",
    protect,
    upload.single("pdf"),
    uploadPDF
);

module.exports = router;