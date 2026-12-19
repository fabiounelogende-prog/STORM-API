
// gemini.js
const axios = require('axios');

const meta = {
    name: 'gemini',
    desc: 'Gemini AI : pose une question et reçois une réponse',
    method: 'get',
    category: 'ai',
    params: ['q'],
};

const MODEL = process.env.GEMINI_MODEL || 'gemini-flash-latest';

async function onStart({ req, res }) {
    try {
        const q = String((req.query && (req.query.q || req.query.prompt)) || '').trim();
        if (!q) {
            return res.status(400).json({
                status: false,
                error: 'Paramètre "q" manquant. Exemple : /gemini?q=Bonjour',
            });
        }
        if (q.length > 4000) {
            return res.status(400).json({ status: false, error: 'Question trop longue (4000 caractères max)' });
        }

        const key = process.env.GEMINI_API_KEY;
        if (!key) {
            return res.status(500).json({ status: false, error: 'GEMINI_API_KEY manquante côté serveur' });
        }

        const { data } = await axios.post(
            `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
            { contents: [{ role: 'user', parts: [{ text: q }] }] },
            { headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, timeout: 30000 }
        );

        const parts = (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) || [];
        const answer = parts.map(p => p.text || '').join('').trim();
        if (!answer) {
            return res.status(502).json({ status: false, error: 'Réponse vide de Gemini' });
        }

        res.status(200).json({ status: true, model: MODEL, question: q, answer });
    } catch (error) {
        const msg = (error.response && error.response.data && error.response.data.error && error.response.data.error.message) || error.message;
        res.status(500).json({ status: false, error: msg });
    }
}

module.exports = { meta, onStart };
