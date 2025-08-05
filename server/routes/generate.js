const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const router = express.Router();

// Initialize Gemini client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

router.post('/', async (req, res) => {
  const { area, issueType } = req.body;

  const promptMap = {
    congestion: `Suggest traffic decongestion strategies for ${area}.`,
    report: `Simulate a real-time traffic report for ${area}.`,
    summary: `Give an AI-generated summary of traffic patterns in ${area}.`,
  };

  const prompt = promptMap[issueType] || `Provide traffic insights for ${area}.`;

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    res.json({ output: text });
  } catch (err) {
    console.error("Gemini API error:", err);
    res.status(500).json({ error: 'Gemini API error' });
  }
});

module.exports = router;
