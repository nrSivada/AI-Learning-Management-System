const express=require("express");
const router=express.Router();

const protect=require("../middleware/authMiddleware");
const {summarizeNotes}=require("../controllers/aiController");

router.post("/summarize", protect, summarizeNotes);

module.exports=router;