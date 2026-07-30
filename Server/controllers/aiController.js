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

module.exports= {summarizeNotes};