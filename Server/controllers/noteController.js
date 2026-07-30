const Note= require("../models/Note");

const createNote= async(req, res)=>{
    try{
        const{title, subject, content}= req.body;

        if(!title|| !subject|| !content){
            return res.status(400).send({
                message:"All fields are required."
            });
        }

        const note= await Note.create({
            title,
            subject,
            content,
            user: req.user.id,
        });

        res.status(200).send({
            success: true,
            message:"note created successfully.",
            note,
        });

    }
    catch(error){
        console.log(error);
        res.status(500).send({
            message:"Server error."
        });
    }
}

const getAllNotes= async(req, res)=>{
    try{

        const notes= await Note.find({
            user:req.user.id
        }).sort({createdAt:-1});

        res.status(200).send({
            success:true,
            count:notes.length,
            notes,
        });
    }
    catch(error){
        console.log(error);

        res.status(500).send({
            message:"Server error."
        });
    }
};

const getNoteById= async(req,res)=>{

    try{
        const {id}= req.params;

        const note= await Note.findOne({
            _id:id,
            user:req.user.id,
        });
        
        if(!note){
            return res.status(404).send({
                message: "Note not found."
            });
        }

        res.status(200).send({
            success: true,
            note,
        });
    }
    catch(error){
        console.log(error);

        res.status(500).send({
            message:"Server error."
        })
    }
}

module.exports={createNote, getAllNotes, getNoteById}