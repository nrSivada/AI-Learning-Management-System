const fs = require("fs");
const pdfParse = require("pdf-parse");
const model = require("../config/ai");
const PdfParse = require("pdf-parse");

const uploadPDF = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a PDF"
            });
        }

        const dataBuffer = fs.readFileSync(req.file.path);

        const pdfData = await pdfParse(dataBuffer);

        const prompt = `
You are an AI tutor.

Summarize the following study material.

Rules:
1. Keep the summary concise.
2. Use bullet points.
3. Highlight important concepts.
4. Do not add information that is not present.

Study Material:

${pdfData.text}
`;

        const result = await model.generateContent(prompt);

        const response = await result.response;

        const summary = response.text();

        res.status(200).json({
            success: true,
            filename: req.file.filename,
            pages: pdfData.numpages,
            summary
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};

const askPDFQuestion=async(req, res)=>{
    try{

        if(!req.file){
            return res.status(404).send({
                success:false,
                message:"Please upload a file."
            });
        }

        const{question}=req.body;

        if(!question){
            return res.status(404).send({
                success:false,
                message:"Question is required."
            });
        }

        const databuffer= fs.readFileSync(req.file.path);

        const pdfData= await pdfParse(databuffer);

        const prompt= `You are an AI tutor.
        Answer Only using the study material below.
        If the answer is not present in the pdf, reply:
        "I couldn't find this information in the uploaded pdf."
        Study material:
        ${pdfData.text}
        Question:
        ${question}
        `;

        const result= await model.generateContent(prompt);

        const answer= result.response.text();

        res.status(400).send({
            success:true,
            question,
            answer
        });


    }
    catch(error){
        console.log(error);

        res.status(500).send({
            message:"Server error"
        });
    }
}

const generatePDFQuiz = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a PDF"
            });
        }

        const { numberOfQuestions } = req.body;

        const dataBuffer = fs.readFileSync(req.file.path);
        const pdfData = await pdfParse(dataBuffer);

        const prompt = `
You are an expert teacher.

Generate ${numberOfQuestions || 10} multiple-choice questions
from the study material below.

Rules:
- 4 options each
- Mention the correct answer
- Use only the uploaded PDF

Study Material:

${pdfData.text}
`;

        const result = await model.generateContent(prompt);
        const quiz = result.response.text();

        res.status(200).json({
            success: true,
            quiz
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};

const generatePDFFlashcards = async(req, res)=>{
    try{
        if(!req.file){
            return res.status(400).send({
                success:false,
                message:"Please upload a file."
            });
        }

        const {numberOfFlashcards}=req.body;

        const dataBuffer= fs.readFileSync(req.file.path);

        const pdfData= await pdfParse(dataBuffer);

        const prompt=`You are an AI tutor.

Generate ${numberOfFlashcards || 10} flashcards from the study material.

Rules:
- Front: Question or Topic
- Back: Short explanation
- Keep each answer under 40 words.
- Use only the uploaded PDF.

Study Material:

${pdfData.text}
`;

const result= await model.generateContent(prompt);

const flashcards= result.response.text();

res.status(200).send({
    success:true,
    flashcards
});

    }
    catch(error){
        console.log(error);

        res.status(500).send({
            message:"Server error."
        });
    }
}
const generatePDFMindMap = async (req, res) => {
    try {

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a PDF"
            });
        }

        const dataBuffer = fs.readFileSync(req.file.path);
        const pdfData = await pdfParse(dataBuffer);

        const prompt = `
You are an expert teacher.

Read the study material below.

Generate a hierarchical mind map.

Rules:
- Use Markdown.
- Use headings and bullet points.
- Show relationships clearly.
- Do not include any information not present in the PDF.

Study Material:

${pdfData.text}
`;

        const result = await model.generateContent(prompt);

        const mindMap = result.response.text();

        res.status(200).json({
            success: true,
            mindMap
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }
};

module.exports = { uploadPDF, askPDFQuestion, generatePDFQuiz, generatePDFFlashcards, generatePDFMindMap};