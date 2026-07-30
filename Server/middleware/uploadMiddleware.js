const multer = require("multer");
const path = require("path");

// Configure storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },

    filename: function (req, file, cb) {
        const uniqueName =
            Date.now() + "-" + file.originalname;

        cb(null, uniqueName);
    }
});


const fileFilter = (req, file, cb) => {
    console.log("Original Name:", file.originalname);
    console.log("Mime Type:", file.mimetype);

    const isPdfMime =
        file.mimetype === "application/pdf" ||
        file.mimetype === "application/octet-stream";

    const isPdfExtension = file.originalname
        .toLowerCase()
        .endsWith(".pdf");

    if (isPdfMime && isPdfExtension) {
        cb(null, true);
    } else {
        cb(new Error("Only PDF files are allowed!"), false);
    }
};

const upload = multer({
    storage,
    fileFilter
});

module.exports = upload;