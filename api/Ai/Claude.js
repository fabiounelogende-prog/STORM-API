// API "Claude créateur Célestin" — fonction serverless Vercel
// Route : /api/claude-createur-celestin
// Variable d'environnement (optionnelle) : ANTHROPIC_API_KEY

const INFO = {
  api: "Claude créateur Célestin",
  createur: "Célestin Olua",
  version: "1.0.0",
  endpoints: {
    "GET /api/claude-createur-celestin": "Infos de l'API",
    "GET /api/claude-createur-celestin?q=Bonjour": "Pose une question à Claude",
    "POST /api/claude-createur-celestin": 'Body JSON : {"q":"ta question"}'
  }
};

function setCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

async function handler(req, res) {
  setCors(res);
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "GET" && req.method !== "POST") {
    return res.status(405).json({ status: false, erreur: "Méthode non autorisée" });
  }

  let q = (req.query && req.query.q) || "";
  if (req.method === "POST") {
    let body = req.body;
    if (typeof body === "string") {
      try { body = JSON.parse(body); } catch { return res.status(400).json({ status: false, erreur: "JSON invalide" }); }
    }
    q = (body && body.q) || q;
  }
  q = String(q || "").trim();

  // Pas de question : on renvoie les infos de l'API
  if (!q) return res.status(200).json({ status: true, ...INFO });
  if (q.length > 4000) return res.status(400).json({ status: false, erreur: "Question trop longue (4000 caractères max)" });

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) {
    return res.status(500).json({ status: false, erreur: "ANTHROPIC_API_KEY manquante côté serveur" });
  }

  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-sonnet-5-5",
        max_tokens: 1024,
        system: "Tu es Claude, une IA créée par Anthropic, servie via l'API de Célestin Olua. Réponds dans la langue de l'utilisateur.",
        messages: [{ role: "user", content: q }]
      })
    });
    const data = await r.json();
    if (!r.ok) {
      return res.status(502).json({ status: false, erreur: (data && data.error && data.error.message) || "Erreur du service Claude" });
    }
    const reponse = (data.content || []).filter(b => b.type === "text").map(b => b.text).join("\n");
    return res.status(200).json({ status: true, createur: INFO.createur, question: q, reponse });
  } catch (e) {
    return res.status(500).json({ status: false, erreur: "Erreur serveur : " + e.message });
  }
}

handler.meta = {
  name: "claude",
  desc: "Pose une question à Claude (nécessite ANTHROPIC_API_KEY).",
  method: ["get", "post"],
  category: "ai",
  params: [
    {
      name: "q",
      desc: "Question à poser à Claude",
      example: "Bonjour",
      required: false
    }
  ]
};
handler.onStart = ({ req, res }) => handler(req, res);

module.exports = handler;
