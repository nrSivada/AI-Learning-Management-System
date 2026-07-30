const { GoogleGenerativeAI}= require("@google/genai");

const genAI= new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash"
});

model.export= model;