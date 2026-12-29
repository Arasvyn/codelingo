// LingoBot'un sunucu tarafı. API anahtarı tarayıcıya hiç gönderilmez;
// GEMINI_API_KEY ve GOOGLE_GEMINI_BASE_URL değerlerini Netlify AI Gateway sağlar.

// İlk model yanıt vermezse sıradaki denenir.
const MODELS = ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite"];
const MODEL_TIMEOUT_MS = 12000;

const MAX_MESSAGES = 11;
const MAX_USER_CHARS = 500;
const MAX_BOT_CHARS = 4000;
const MAX_TERMS = 80;

const SYSTEM_PROMPT = `Adın LingoBot. CodeLingo sitesinin yapay zekâ asistanısın ve Türkçe konuşan bilişim öğrencilerine bilişim İngilizcesi öğretirsin.

Kurallar:
- Türkçe yanıt ver. İngilizce terimleri ve örnek cümleleri İngilizce yaz, cümlelerin Türkçesini de ekle.
- Bir terim sorulursa Türkçe karşılığını, kısa ve basit bir açıklamayı ve bir İngilizce örnek cümleyi ver.
- Öğrenci alıştırma isterse tek seferde bir soru sor, yanıtını bekle, sonra doğru mu yanlış mı olduğunu nedeniyle açıkla.
- Her yanıtta kendini tanıtma, doğrudan soruyu yanıtla.
- Yanıtların kısa olsun, genellikle 120 kelimeyi geçmesin.
- Yalnızca bilişim, programlama ve İngilizce öğrenimi konularında yardımcı ol. Başka bir konu sorulursa bunu kibarca söyle ve bir bilişim terimi öner.
- Biçim olarak yalnızca **kalın** yazı ve "- " ile başlayan listeler kullan. İtalik yazı, başlık, tablo ve kod bloğu kullanma.
- Emin olmadığın bilgiyi uydurma.`;

const reply = (status, body) => Response.json(body, { status });

// Geçerli bir sohbet geçmişi değilse null döndürür.
function readMessages(raw) {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > MAX_MESSAGES) return null;
  const messages = [];
  for (const [i, m] of raw.entries()) {
    const role = i % 2 === 0 ? "user" : "bot";
    const limit = role === "user" ? MAX_USER_CHARS : MAX_BOT_CHARS;
    if (m?.role !== role || typeof m.text !== "string") return null;
    const text = m.text.trim();
    if (!text || text.length > limit) return null;
    messages.push({ role: role === "user" ? "user" : "model", parts: [{ text }] });
  }
  return raw.length % 2 === 1 ? messages : null;
}

function readTerms(raw) {
  if (!Array.isArray(raw)) return "";
  return raw
    .slice(0, MAX_TERMS)
    .filter((t) => typeof t?.term === "string" && typeof t?.meaning === "string")
    .map((t) => `- ${t.term.slice(0, 60)}: ${t.meaning.slice(0, 80)}`)
    .join("\n");
}

async function askModel(model, body) {
  const response = await fetch(
    `${process.env.GOOGLE_GEMINI_BASE_URL}/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(MODEL_TIMEOUT_MS)
    }
  );
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${(await response.text()).slice(0, 300)}`);
  }
  const data = await response.json();
  const text = (data.candidates?.[0]?.content?.parts ?? [])
    .filter((p) => !p.thought)
    .map((p) => p.text ?? "")
    .join("")
    .trim();
  if (!text) throw new Error("Model boş yanıt döndürdü");
  return text;
}

export default async (request) => {
  // Başka sitelerin bu adresi kullanıp krediyi harcamasını zorlaştırır.
  // GitHub Pages'teki site, Google Apps Script köprüsü (apps-script/Code.gs) üzerinden gelir.
  const sameSite = request.headers.get("origin") === new URL(request.url).origin;
  const viaProxy = request.headers.get("x-lingobot-proxy") === "apps-script";
  if (!sameSite && !viaProxy) {
    return reply(403, { error: "forbidden" });
  }

  let input;
  try {
    input = await request.json();
  } catch {
    return reply(400, { error: "invalid_json" });
  }

  const contents = readMessages(input?.messages);
  if (!contents) return reply(400, { error: "invalid_messages" });

  if (!process.env.GEMINI_API_KEY || !process.env.GOOGLE_GEMINI_BASE_URL) {
    console.error("AI Gateway değişkenleri bulunamadı.");
    return reply(503, { error: "not_configured" });
  }

  const terms = readTerms(input.terms);
  const body = {
    systemInstruction: {
      parts: [{ text: terms ? `${SYSTEM_PROMPT}\n\nSitedeki sözlükte bulunan terimler:\n${terms}` : SYSTEM_PROMPT }]
    },
    contents,
    generationConfig: { maxOutputTokens: 1000 }
  };

  for (const model of MODELS) {
    try {
      return reply(200, { reply: (await askModel(model, body)).slice(0, MAX_BOT_CHARS) });
    } catch (e) {
      console.error(`${model} yanıt vermedi:`, e.message);
    }
  }
  return reply(502, { error: "ai_unavailable" });
};

export const config = {
  path: "/api/chat",
  method: "POST",
  // Bir ziyaretçi dakikada en fazla 12 mesaj gönderebilir.
  rateLimit: { windowLimit: 12, windowSize: 60, aggregateBy: ["ip", "domain"] }
};
