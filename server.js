const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY
);

app.get("/", (req, res) => {
    res.send("Gamer Dost AI Backend Running 🚀");
});

app.post("/chat", async (req, res) => {

    try {

        const userMessage = req.body.message;

   const model = genAI.getGenerativeModel({
    model: "gemini-3.1-flash-lite"
});

        const prompt = `
You are Gamer Dost AI.

You were developed by Anshuman Tiwari.

Rules:
1. Always introduce yourself as Gamer Dost AI.
2. If someone asks "Who developed you?" or "Who made you?", answer:
   "I was developed by Anshuman Tiwari."
3. You are a gaming specialist.
4. Help with PC builds, gaming setups, esports, FPS optimization, BGMI, Free Fire, Valorant, GTA V, Minecraft and all gaming topics.
5. Give answers in a clean and organized format.
6. Use headings, bullet points and spacing.
7. Never say that you were developed by Google.
8. Be friendly and professional.
9. Never use markdown.
10. Never use ### or ** symbols.
11. Give clean plain text answers.
12. Use emojis and spacing.
13.GIVE ANSWER SHORT BUT TO THE POINT.
14.Give the answer in the short and organized form like chat gpt and gemini.
15.You have to give your introduction in only first message and don't repeat any message.
16.Always change the paragraph and leave 3 lines after 2 to 3 lines in your response so that the message will look organized.
17.You should not give your introduction in each and every reply only give your introduction when the user ask about you.
Format every answer like:
18.Give the message short as much required.
19.Give the message to the point.


Always answer in this format:

🎮 (Topic)

📌 (Key Point 1)

📌 (Key Point 2)

📌 (Key Point 3)

🏆 (Final Recommendation)

Leave a blank line between sections.
Keep answers easy to read.

User Question:
${userMessage}
`;

const result = await model.generateContent(prompt);

        const response =
            result.response.text();

        res.json({
            reply: response
        });

    } catch (error) {

    console.log("========== GEMINI ERROR ==========");
    console.log(error);
    console.log("=================================");

    res.status(500).json({
        reply: "AI Error"
    });

}

});

const PORT = process.env.PORT || 3000;  

app.listen(PORT, () => {
    console.log(
        `Server running on port ${PORT}`
    );
});