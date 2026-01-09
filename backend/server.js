import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/analyze", async (req, res) => {
  try {
    const { subject, syllabus } = req.body;

    if (!subject || !syllabus) {
      return res.status(400).json({ error: "Missing data" });
    }

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are an academic assistant for engineering students."
        },
        {
          role: "user",
          content: `
Subject: ${subject}
Syllabus: ${syllabus}

Give:
1. Important exam topics
2. High-weight chapters
3. Exam tips
`
        }
      ],
    });

    res.json({
      analysis: response.choices[0].message.content
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("🔥 OpenAI server running at http://localhost:3000");
});
