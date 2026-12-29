/* --- LINGOBOT: YAPAY ZEKÂ SOHBETİ ---
   Yapay zekâ modelini Netlify fonksiyonu çağırır (netlify/functions/chat.mjs).
   GitHub Pages'teki site fonksiyona Google Apps Script köprüsüyle ulaşır (apps-script/Code.gs).
   Bu dosyada API anahtarı yoktur. */
const CHAT_PROXY_URL = "https://script.google.com/macros/s/AKfycbxrhnPqgpQ6l240j4x1cbOJbPef4od5zVKBsNjtM68cTXKeFWhs8mUe0E8kutus9SXscw/exec";
const CHAT_URL = location.hostname.endsWith(".github.io") ? CHAT_PROXY_URL : "/api/chat";
const CHAT_HISTORY_LIMIT = 10;

const chatMessages = [];
let chatBusy = false;

const chatLog = document.getElementById("chat-log");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatSend = document.getElementById("chat-send");
const chatSuggestions = document.getElementById("chat-suggestions");

// **kalın** yazıyı gösterir. Yanıt HTML olarak yorumlanmaz, metin olarak eklenir.
function appendFormattedText(parent, text) {
  text.split(/\*\*(.+?)\*\*/g).forEach((part, i) => {
    if (!part) return;
    if (i % 2 === 1) {
      const strong = document.createElement("strong");
      strong.textContent = part;
      parent.appendChild(strong);
    } else {
      // Tek yıldızlı italik işaretleri gösterilmez.
      parent.append(part.replace(/\*([^*\n]+)\*/g, "$1"));
    }
  });
}

function renderBotText(bubble, text) {
  let list = null;
  text.split("\n").forEach((rawLine) => {
    const line = rawLine.trim();
    if (!line) {
      list = null;
      return;
    }
    const isItem = /^[-*•]\s+/.test(line);
    if (isItem && !list) {
      list = document.createElement("ul");
      bubble.appendChild(list);
    }
    if (!isItem) list = null;
    const el = document.createElement(isItem ? "li" : "p");
    appendFormattedText(el, isItem ? line.replace(/^[-*•]\s+/, "") : line);
    (list || bubble).appendChild(el);
  });
}

function addChatBubble(role, text) {
  const bubble = document.createElement("div");
  bubble.className = `chat-bubble chat-${role}`;
  if (role === "bot") renderBotText(bubble, text);
  else bubble.textContent = text;
  chatLog.appendChild(bubble);
  chatLog.scrollTop = chatLog.scrollHeight;
  return bubble;
}

function addTypingBubble() {
  const bubble = addChatBubble("bot", "");
  bubble.classList.add("chat-typing");
  bubble.setAttribute("aria-label", "LingoBot yazıyor");
  for (let i = 0; i < 3; i++) bubble.appendChild(document.createElement("span"));
  chatLog.scrollTop = chatLog.scrollHeight;
  return bubble;
}

function chatErrorText(status) {
  if (status === 429) return "Çok hızlı mesaj gönderdin. Bir dakika bekleyip tekrar dene.";
  if (status === 404 || status === 405) return "LingoBot yalnızca yayınlanan sitede çalışır.";
  return "LingoBot şu an yanıt veremiyor. Biraz sonra tekrar dene.";
}

async function requestBotReply() {
  // Geçmiş her zaman bir kullanıcı mesajıyla başlar, bu yüzden sınır çift sayıdır.
  // text/plain, Apps Script'in desteklemediği CORS ön isteğini önler.
  const response = await fetch(CHAT_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      messages: chatMessages.slice(-(CHAT_HISTORY_LIMIT + 1)),
      terms: loadTermStore().terms.map(({ term, meaning }) => ({ term, meaning }))
    }),
    signal: AbortSignal.timeout(30000)
  });
  const data = response.ok ? await response.json() : {};
  if (!data.reply) {
    // Apps Script durum kodunu yanıtın içinde gönderir.
    throw Object.assign(new Error("Sohbet isteği başarısız"), { status: data.status || response.status });
  }
  return data.reply;
}

async function sendChatMessage(text) {
  const question = text.trim();
  if (!question || chatBusy) return;

  chatBusy = true;
  chatSend.disabled = true;
  chatSuggestions.classList.add("hidden");
  chatInput.value = "";

  const userBubble = addChatBubble("user", question);
  chatMessages.push({ role: "user", text: question });
  const typing = addTypingBubble();

  try {
    const answer = await requestBotReply();
    chatMessages.push({ role: "bot", text: answer });
    typing.remove();
    const bubble = addChatBubble("bot", answer);
    // Uzun yanıtlarda okumaya baştan başlanabilsin diye soru yukarı hizalanır.
    if (bubble.offsetHeight > chatLog.clientHeight) chatLog.scrollTop = userBubble.offsetTop - chatLog.offsetTop;
  } catch (e) {
    console.error(e);
    // Yanıtlanmayan soru geçmişten çıkar ve düzenlenebilmesi için kutuya geri yazılır.
    chatMessages.pop();
    typing.remove();
    addChatBubble("bot", chatErrorText(e.status)).classList.add("chat-error");
    if (!chatInput.value) chatInput.value = question;
  } finally {
    chatBusy = false;
    chatSend.disabled = false;
  }
}

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  sendChatMessage(chatInput.value);
});

chatSuggestions.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (btn) sendChatMessage(btn.textContent);
});

document.getElementById("chat-avatar").innerHTML = getOwlMascotSVG("happy");
addChatBubble("bot", "Merhaba, ben **LingoBot**. Bir bilişim terimini sorabilir, örnek cümle isteyebilir ya da benimle alıştırma yapabilirsin.");
