const Note = require('../models/Note');


const getAllNotes = async (req,res) => {
    try {
        const notes = await Note.find();
        res.json(notes);

    }catch(err){
        res.status(500).json({ message: 'Server Error' });


    }
}


const createNote = async(req,res)=>{
    try{
        const note = new Note({
            title:req.body.title,
            content:req.body.content

        })
        await note.save();
        res.json({message: 'Note saved', note})
    } catch (err){
         res.status(500).json({ message: 'Server Error' });

    }
}

const updateNote = async(req,res)=>{
    try{
        const note = await Note.findByIdAndUpdate(
          req.params.id,
          {title:req.body.title, content: req.body.content  },
          {new : true}  
        );
         res.json({ message: 'Note updated ✅', note });

    }catch(err){
        res.status(500).json({ message: 'Server Error' });

    }
}

const deleteNote = async (req, res) => {
  try {
    await Note.findByIdAndDelete(req.params.id);
    res.json({ message: 'Note deleted ✅' });
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
};


module.exports = { getAllNotes, createNote, updateNote, deleteNote };