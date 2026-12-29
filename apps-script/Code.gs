// LingoBot köprüsü (Google Apps Script web uygulaması).
// Bazı internet bağlantıları netlify.app adreslerini açamadığı için GitHub Pages'teki
// site mesajı buraya gönderir, bu kod da Netlify fonksiyonuna iletir.

const CHAT_URL = "https://codelingo-app-282.netlify.app/api/chat";
const MAX_BODY_CHARS = 60000;
const MAX_REQUESTS_PER_MINUTE = 40; // Tüm ziyaretçilerin toplamı

function doPost(e) {
  const body = e && e.postData ? e.postData.contents : "";
  if (!body || body.length > MAX_BODY_CHARS) return reply(400, { error: "invalid_messages" });
  if (isOverLimit()) return reply(429, { error: "rate_limited" });

  try {
    const response = UrlFetchApp.fetch(CHAT_URL, {
      method: "post",
      contentType: "application/json",
      headers: { "X-LingoBot-Proxy": "apps-script" },
      payload: body,
      muteHttpExceptions: true
    });
    return reply(response.getResponseCode(), JSON.parse(response.getContentText()));
  } catch (err) {
    console.error(err);
    return reply(502, { error: "ai_unavailable" });
  }
}

// Adres tarayıcıda açılınca köprünün yayında olduğunu gösterir.
function doGet() {
  return reply(200, { ok: true });
}

function isOverLimit() {
  const cache = CacheService.getScriptCache();
  const key = "count-" + Math.floor(Date.now() / 60000);
  const count = Number(cache.get(key) || 0) + 1;
  cache.put(key, String(count), 120);
  return count > MAX_REQUESTS_PER_MINUTE;
}

// Apps Script HTTP durum kodu ayarlayamadığı için kod yanıtın içinde gönderilir.
function reply(status, data) {
  return ContentService
    .createTextOutput(JSON.stringify(Object.assign({ status: status }, data)))
    .setMimeType(ContentService.MimeType.JSON);
}
