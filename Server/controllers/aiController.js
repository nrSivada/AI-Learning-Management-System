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

module.exports= {summarizeNotes, askQuestion};