import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "../public")));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "MAHYAR SOCIAL API", time: new Date().toISOString() });
});

app.get("/api/ai/status", (_req, res) => {
  res.json({
    openaiConfigured: Boolean(process.env.OPENAI_API_KEY),
    anthropicConfigured: Boolean(process.env.ANTHROPIC_API_KEY),
    providers: ["openai", "anthropic"]
  });
});

// API keys are read only from server environment variables.
// This endpoint is a safe starter integration; production deployments should add
// authentication, per-business permissions, rate limits and usage accounting.
app.post("/api/ai/chat", async (req, res) => {
  const { provider = "openai", prompt, system = "You are a helpful business assistant. Do not invent prices, stock or business policies." } = req.body || {};
  if (!prompt || typeof prompt !== "string") return res.status(400).json({ error: "متن درخواست الزامی است." });

  try {
    if (provider === "openai") {
      if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: "کلید OpenAI در تنظیمات سرور ثبت نشده است." });
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
          messages: [{ role: "system", content: system }, { role: "user", content: prompt }],
          temperature: 0.4
        })
      });
      const data = await response.json();
      if (!response.ok) return res.status(response.status).json({ error: data.error?.message || "خطا در ارتباط با OpenAI" });
      return res.json({ provider, text: data.choices?.[0]?.message?.content || "", usage: data.usage || null });
    }

    if (provider === "anthropic") {
      if (!process.env.ANTHROPIC_API_KEY) return res.status(503).json({ error: "کلید Claude در تنظیمات سرور ثبت نشده است." });
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "x-api-key": process.env.ANTHROPIC_API_KEY,
          "anthropic-version": "2023-06-01",
          "content-type": "application/json"
        },
        body: JSON.stringify({
          model: process.env.ANTHROPIC_MODEL || "claude-3-7-sonnet-latest",
          max_tokens: 1200,
          system,
          messages: [{ role: "user", content: prompt }]
        })
      });
      const data = await response.json();
      if (!response.ok) return res.status(response.status).json({ error: data.error?.message || "خطا در ارتباط با Claude" });
      return res.json({ provider, text: (data.content || []).filter(x => x.type === "text").map(x => x.text).join("\n"), usage: data.usage || null });
    }

    return res.status(400).json({ error: "ارائه‌دهنده پشتیبانی نمی‌شود." });
  } catch (error) {
    return res.status(500).json({ error: "ارتباط با سرویس هوش مصنوعی برقرار نشد.", detail: error.message });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`MAHYAR SOCIAL is running on http://localhost:${port}`));
