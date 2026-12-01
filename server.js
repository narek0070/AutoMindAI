require("dotenv").config();
const express = require("express");
const path = require("path");
const { GoogleGenAI } = require("@google/genai");

const app = express();
app.set("trust proxy", 1);
const PORT = process.env.PORT || 3000;
const MODEL_NAME = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

// Инициализируем AI-клиент ключом из .env
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Автоматическое переключение на запасную модель при сбоях (503 / 429 / 404)
async function generateWithFallback(params) {
  const modelsToTry = [
    ...new Set([MODEL_NAME, "gemini-3.5-flash-lite", "gemini-2.5-flash"]),
  ];
  let lastError;

  for (const model of modelsToTry) {
    try {
      return await ai.models.generateContent({
        ...params,
        model,
      });
    } catch (err) {
      lastError = err;
      if (err.status === 503 || err.status === 429 || err.status === 404) {
        console.warn(
          `Модель ${model} недоступна (${err.status}), пробуем следующую...`,
        );
        continue;
      }
      throw err;
    }
  }
  throw lastError;
}

app.use(express.json({ limit: "100kb" }));
app.use(express.static(path.join(__dirname, "public")));

// Передаём публичные настройки Supabase на фронтенд
app.get("/api/config", (req, res) => {
  res.json({
    supabaseUrl: process.env.SUPABASE_URL || "",
    supabaseAnonKey: process.env.SUPABASE_ANON_KEY || "",
  });
});

// Защита от спама (не более 20 запросов в минуту с одного IP)
const rateMap = new Map();
function rateLimit(req, res, next) {
  const ip = req.ip || "local";
  const now = Date.now();
  const windowMs = 60 * 1000;
  const record = rateMap.get(ip) || { count: 0, start: now };

  if (now - record.start > windowMs) {
    record.count = 1;
    record.start = now;
  } else {
    record.count += 1;
  }
  rateMap.set(ip, record);

  if (record.count > 20) {
    return res
      .status(429)
      .json({ error: "Too many requests. Please wait a minute." });
  }
  next();
}

// =======================================================
// ЭНДПОИНТ 1: AI-ДИАГНОСТИКА ПО СИМПТОМАМ
// =======================================================
app.post("/api/diagnose", rateLimit, async (req, res) => {
  try {
    if (
      !process.env.GEMINI_API_KEY ||
      process.env.GEMINI_API_KEY.includes("вставь_сюда")
    ) {
      return res
        .status(500)
        .json({ error: "GEMINI_API_KEY не настроен в файле .env на сервере." });
    }

    const { car, history, lang } = req.body;
    if (!car || !Array.isArray(history) || history.length === 0) {
      return res
        .status(400)
        .json({ error: "Укажите автомобиль и описание проблемы." });
    }

    const langNames = { en: "English", ru: "Russian", hy: "Armenian" };
    const targetLang = langNames[lang] || "Russian";

    const systemInstruction = `
You are AutoMind AI, an experienced automotive diagnostic assistant.
Respond strictly in ${targetLang}.
Vehicle being diagnosed: ${String(car).slice(0, 100)}.

Rules:
1. If this is the user's FIRST message in the conversation (history length == 1), DO NOT jump to conclusions yet. Ask 2-3 short, specific clarifying questions (e.g., cold vs warm engine, sound type, dashboard warning lights, rpm behavior).
2. If the user has ALREADY answered your clarifying questions (history length > 1), provide:
   - 2-3 most likely causes ranked from simplest/most common to complex.
   - What to check first before visiting a workshop.
   - A clear disclaimer at the end stating that this is a preliminary AI assessment and does not replace an in-person inspection by a certified mechanic.
3. Keep formatting clean and concise (use short bullet points, avoid giant walls of text).
        `.trim();

    const formattedContents = history.slice(-6).map((msg) => ({
      role: msg.role === "ai" ? "model" : "user",
      parts: [{ text: String(msg.text).slice(0, 1000) }],
    }));

    const response = await generateWithFallback({
      contents: formattedContents,
      config: {
        systemInstruction,
        maxOutputTokens: 700,
        temperature: 0.5,
      },
    });

    res.json({ reply: response.text || "Не удалось сформировать ответ." });
  } catch (err) {
    console.error("AI Diagnose Error:", err);
    res.status(500).json({ error: "Ошибка при обращении к AI-серверу." });
  }
});

// =======================================================
// ЭНДПОИНТ 2: AI-ГЕНЕРАТОР ОБЪЯВЛЕНИЙ О ПРОДАЖЕ АВТО
// =======================================================
app.post("/api/generate-listing", rateLimit, async (req, res) => {
  try {
    if (
      !process.env.GEMINI_API_KEY ||
      process.env.GEMINI_API_KEY.includes("вставь_сюда")
    ) {
      return res
        .status(500)
        .json({ error: "GEMINI_API_KEY не настроен в файле .env на сервере." });
    }

    const { model, year, price, mileage, features, lang } = req.body;
    if (!model || !year || !price) {
      return res
        .status(400)
        .json({ error: "Заполните марку, год и цену автомобиля." });
    }

    const langNames = { en: "English", ru: "Russian", hy: "Armenian" };
    const targetLang = langNames[lang] || "Russian";

    const prompt = `
Create a clean, trustworthy, ready-to-publish car sale listing in ${targetLang} (suitable for marketplaces like List.am or Auto.ru).
Car details:
- Model: ${String(model).slice(0, 100)}
- Year: ${Number(year)}
- Price: $${Number(price).toLocaleString()}
- Mileage: ${Number(mileage || 0).toLocaleString()} km
- Highlights & condition: ${String(features || "").slice(0, 500)}

Structure the ad with a clear headline, bullet points for key specs/condition, and a polite call-to-action at the end. Output plain text only without markdown asterisks (**).
        `.trim();

    const response = await generateWithFallback({
      contents: prompt,
      config: {
        maxOutputTokens: 500,
        temperature: 0.7,
      },
    });

    res.json({ listing: response.text || "" });
  } catch (err) {
    console.error("AI Listing Error:", err);
    res.status(500).json({ error: "Ошибка при генерации объявления." });
  }
});

app.listen(PORT, () => {
  console.log(`AutoMind AI server running at http://localhost:${PORT}`);
});
