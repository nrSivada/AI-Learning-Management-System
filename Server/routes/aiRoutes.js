const express=require("express");
const router=express.Router();

const protect=require("../middleware/authMiddleware");
const {summarizeNotes, askQuestion}=require("../controllers/aiController");

router.post("/summarize", protect, summarizeNotes);
router.post("/ask", protect, askQuestion);

module.exports=router;