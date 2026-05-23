const express = require('express');
const router = express.Router();

const { getAllNotes, createNote, updateNote, deleteNote } = require('../controler/noteController');
router.get("/",getAllNotes);
router.post("/",createNote);
router.put('/:id', updateNote);
router.delete('/:id', deleteNote);


module.exports = router;