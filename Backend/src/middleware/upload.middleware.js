const multer = require("multer");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        // destination to upload files [Image, pdf, Video etc...]
        cb(null, 'uploads/');
    }, 
    filename: (req, file, cb) => {
        const uploadedFileName = Date.now() + '-' + file.originalname;
        cb(null, uploadedFileName);
    }
})

const upload = multer({storage: storage});

module.exports = upload;

