const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
    apiKey:process.env.OPENAI_API_KEY, , // sk-... ile baþlayan key
});

app.post('/chat', async (req, res) => {
    try {
        const { messages } = req.body;
        const response = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages,
            max_tokens: 300,
            temperature: 0.85,
        });
        res.json({ reply: response.choices[0]?.message?.content?.trim() });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.post('/proactive', async (req, res) => {
    try {
        const { messages } = req.body;
        const response = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages,
            max_tokens: 150,
            temperature: 0.95,
        });
        res.json({ reply: response.choices[0]?.message?.content?.trim() });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Echoes backend çalýþýyor: http://localhost:${PORT}`));