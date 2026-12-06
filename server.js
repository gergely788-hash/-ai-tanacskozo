import express from "express";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json({ limit: "30kb" }));
app.use(express.static("public"));

const PORT = process.env.PORT || 3000;

async function postJson(url, headers, body) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(90000)
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data?.error?.message || data?.message || `API hiba (${response.status})`);
  }
  return data;
}

const providers = {
  gemini: async (question) => {
    if (!process.env.GEMINI_API_KEY) throw new Error("Nincs beállítva a GEMINI_API_KEY.");
    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const data = await postJson(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      { "x-goog-api-key": process.env.GEMINI_API_KEY },
      { contents: [{ parts: [{ text: question }] }] }
    );
    return data.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("") || "Nem érkezett szöveges válasz.";
  },
  grok: async (question) => {
    if (!process.env.XAI_API_KEY) throw new Error("Nincs beállítva az XAI_API_KEY.");
    const model = process.env.GROK_MODEL || "grok-4.7";
    const data = await postJson("https://api.x.ai/v1/chat/completions",
      { Authorization: `Bearer ${process.env.XAI_API_KEY}` },
      { model, messages: [{ role: "user", content: question }] }
    );
    return data.choices?.[0]?.message?.content || "Nem érkezett szöveges válasz.";
  },
  perplexity: async (question) => {
    if (!process.env.PERPLEXITY_API_KEY) throw new Error("Nincs beállítva a PERPLEXITY_API_KEY.");
    const model = process.env.PERPLEXITY_MODEL || "sonar";
    const data = await postJson("https://api.perplexity.ai/chat/completions",
      { Authorization: `Bearer ${process.env.PERPLEXITY_API_KEY}` },
      { model, messages: [{ role: "user", content: question }] }
    );
    return data.choices?.[0]?.message?.content || "Nem érkezett szöveges válasz.";
  },
  chatgpt: async (question) => {
    if (!process.env.OPENAI_API_KEY) throw new Error("Nincs beállítva az OPENAI_API_KEY.");
    const model = process.env.OPENAI_MODEL || "gpt-6.2-astra";
    const data = await postJson("https://api.openai.com/v1/chat/completions",
      { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
      { model, messages: [{ role: "user", content: question }] }
    );
    return data.choices?.[0]?.message?.content || "Nem érkezett szöveges válasz.";
  }
};

app.post("/api/ask", async (req, res) => {
  const question = typeof req.body?.question === "string" ? req.body.question.trim() : "";
  if (!question) return res.status(400).json({ error: "Írd be a kérdésedet." });
  if (question.length > 8000) return res.status(400).json({ error: "A kérdés legfeljebb 8000 karakter lehet." });

  const results = await Promise.all(Object.entries(providers).map(async ([name, call]) => {
    try { return { name, ok: true, answer: await call(question) }; }
    catch (e) { return { name, ok: false, answer: e.message || "Ismeretlen hiba." }; }
  }));
  res.json({ results });
});

app.listen(PORT, () => console.log(`AI Tanácskozó elindult: http://localhost:${PORT}`));
