const express=require("express");
const router=express.Router();

const protect=require("../middleware/authMiddleware");
const {summarizeNotes, askQuestion, generateQuiz, generateFlashCards, generateStudyPlan}=require("../controllers/aiController");

router.post("/summarize", protect, summarizeNotes);
router.post("/ask", protect, askQuestion);
router.post("/quiz", protect, generateQuiz);
router.post("/flashcards", protect, generateFlashCards);
router.post("/studyplan", protect, generateStudyPlan);

module.exports=router;