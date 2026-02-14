const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.middleware');


const NoteController = require("../controllers/note.controller");

if(!NoteController.createNote || !NoteController.getAllNotes){
    throw new Error("Controller functions are missing! Check exports in note.controller.js");
}


router.get('/', auth, NoteController.getAllNotes); // get-all-notes  
router.post('/', auth, NoteController.createNote); // create-notes 

module.exports =  router; 