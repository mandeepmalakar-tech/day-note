const Note = require('../models/note.model');

exports.createNote = async (req, res) => {
    try {
        const { title, description } = req.body;
        const note = await Note.create({
            title,
            description
        });
        return res.status(201).json({ Message: "Notes Created Successfully.", Note: note});
    } catch (error) {
        res.status(500).json({ Error: error.message });
    }
};
exports.getAllNotes = async (req, res) => {
    try {
        const notes = await Note.find();
        if(!notes || notes.length === 0){
            return res.status(404).json({ Message: "No Notes Found." });
        }
        return res.status(200).json({ Message: "Notes Fetched Successfully.", Note: notes });
    } catch (error) {
        res.status(500).json({ Error: error.message });
    } 
};
exports.updateNote = async (req, res) => {
    const { title, description } = req.body;
}
exports.deleteNote = async (req, res) => {

}