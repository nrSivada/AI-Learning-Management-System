const express=require("express");
const router=express.Router();

const protect=require("../middleware/authMiddleware");
const {summarizeNotes, askQuestion, generateQuiz}=require("../controllers/aiController");

router.post("/summarize", protect, summarizeNotes);
router.post("/ask", protect, askQuestion);
router.post("/quiz", protect, generateQuiz);

module.exports=router;