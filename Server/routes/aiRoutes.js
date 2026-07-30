const express=require("express");
const router=express.Router();

const protect=require("../middleware/authMiddleware");
const {summarizeNotes, askQuestion, generateQuiz, generateFlashCards}=require("../controllers/aiController");

router.post("/summarize", protect, summarizeNotes);
router.post("/ask", protect, askQuestion);
router.post("/quiz", protect, generateQuiz);
router.post("/flashcards", protect, generateFlashCards);

module.exports=router;