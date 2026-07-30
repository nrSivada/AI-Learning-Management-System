const model= require("../config/ai");
console.log("MODEL:", model);
console.log("TYPE:", typeof model);
console.log("METHODS:", Object.keys(model));

const summarizeNotes= async (req, res)=>{
    try{
        const{text}=req.body;

        if(!text){
            return res.status(404).send({
                message: "Text is required.",
            });
        }

        const prompt= `You are an AI learning assistant.
        summarize the following notes in simple language 
        Notes
        ${text}`;

        const result= await model.generateContent(prompt);

        const response= result.response.text();

        res.status(200).send({
            success:true,
            summary:response,
        });
    }
    catch(error){
        console.log(error);

        res.status(500).send({
            message:"Server not found."
        });
    }
}

const askQuestion = async(req, res)=>{
    try{
        const{question, notes}=req.body

        if(!question|| !notes){
            return res.status(400).send({
                message:"Questions and Answers are required."
            });
        }

        const prompt=`You are an AI tutor.
        Use only the notes below to answer the student's question.
        If the answer is not present in the notes, reply:
        "I couldn't find the answers in your notes."
        Notes:${notes}
        Questions:${question}`

        const result= await model.generateContent(prompt);

        const answer=result.response.text();

        res.status(200).send({
            success:true,
            answer,
        });
    }
    catch(error){
        res.status(500).send({
            message:"Server Error"
        });
    }
}

const generateQuiz= async(req, res)=>{
    try{
        const{notes}=req.body;

        if(!notes){
            return res.status(404).send({
                message:"Notes are required."
            })
        }

        const prompt= `You are an expert teacher.
        Generate exactly 5 multiple choice questions from the notes below.
        Rules:
        -Each question must have 4 options.
        -Mention the correct answer after every question.
        -Keep the question simple.
        -Return the output in clean markdown.
        Notes:
        ${notes}
        `;

        const result= await model.generateContent(prompt);

        const quiz=result.response.text();

        res.status(200).send({
            success:true,
            quiz,
        });
    }
    catch(error){
        console.log(error);

        res.status(500).send({
            message:"Server error."
        })
    }
}

const generateFlashCards= async(req, res)=>{
    try{
        const {notes}=req.body;

        if(!notes){
            return res.status(404).send({
                message:"Notes are required."
            })
        }

        const prompt=`You are an expert teacher.
        Generate exactly 10 flashcards from the notes below.
        Rule:
        -Every flash card must contain:
        Front:
        Back:
        -Keep answers concise.
        -Return the flashcards in Markdown format.
        Notes:
        ${notes}
        `;

        const result= await model.generateContent(prompt);

        const flashcards=result.response.text();

        res.status(200).send({
            success:true,
            flashcards,
        });
    }
    catch(error){
        console.log(error);
        res.status(500).send({
            message:"Server error."
        })
    }
}

module.exports= {summarizeNotes, askQuestion, generateQuiz, generateFlashCards};