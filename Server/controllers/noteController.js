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

const updateNote= async(req, res)=>{
    try{
        const {id}=req.params;

        const {title, subject, content}=req.body;

        const note= await Note.findOne({
            _id:id,
            user:req.user.id,
        });
        
        if(!note){
           return res.status(404).send({
            message:"Note not found."
           });
        }

        note.title=title || note.title;
        note.subject=subject || note.subject;
        note.content=content || note.content;

        const updatedNote= await note.save();

        res.status(200).send({
            success: true,
            message:"Note updated successfully.",
            note:updatedNote
        });
    }
    catch(error){
        console.log(error);

        res.status(500).send({
            message:"Server error."
        })
    }
}

const deleteNote= async(req, res)=>{
    try{
        const{id}=req.params;

        const note= await Note.findOne({
            _id:id,
            user:req.user.id,
        });

        if(!note){
            return res.status(404).send({
                message:"Note not found."
            })
        }

        await Note.deleteOne();

        res.status(200).send({
            success: true,
            message:"Note deleted successfully."
        });
    }
    catch(error){
        console.log(error);
        res.status(500).send({
            message:"Server error."
        });
    }
}
module.exports={createNote, getAllNotes, getNoteById, updateNote, deleteNote}