const fs = require("fs");
const pdfParse = require("pdf-parse");

const uploadPDF = async (req, res) => {
    try {

        if (!req.file) {
            return res.status(400).json({
                message: "Please upload a PDF."
            });
        }

        // Read uploaded PDF
        const dataBuffer = fs.readFileSync(req.file.path);

        // Extract text
        const pdfData = await pdfParse(dataBuffer);

        res.status(200).json({
            success: true,
            filename: req.file.filename,
            pages: pdfData.numpages,
            text: pdfData.text
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Server Error"
        });

    }
};

module.exports = {
    uploadPDF
};