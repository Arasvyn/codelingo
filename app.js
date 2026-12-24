const units = [
  {
    id: 0,
    sectionLabel: "SECTION 1 • UNIT 1",
    title: "Hardware & Peripherals",
    theme: "theme-green",
    icon: "🖥️",
    unlocked: true,
    completed: false,
    questions: [
      {
        type: "audio",
        quote: "I don't have a ball inside me! I use light to detect movement on your mouse mat.",
        audioFile: "sesler/konu1_soru1.mp3",
        pitch: 1.15,
        rate: 1.05,
        options: ["Optical Mouse", "Touchpad", "Joystick", "Trackball"],
        answer: 0,
        trMeaning: "Optik Fare (Altında top yerine ışık sensörü kullanır)",
        why: "İpucunda 'içimde top yok, yüzeydeki hareketi algılamak için ışık (light) kullanırım' deniyor. Eski mekanik farelerin aksine ışık sensörü kullanan cihaz Optical Mouse'tur."
      },
      {
        type: "match",
        prompt: "Match each hardware term with its meaning",
        pairs: [
          { term: "Optical Mouse", icon: "🖱️", category: "INPUT", matchText: "Uses light to track movement" },
          { term: "RAM Module", icon: "🧠", category: "MEMORY", matchText: "Geçici bellek / Ana karta takılır" },
          { term: "Surge Protector", icon: "⚡", category: "POWER", matchText: "Ani voltaj yükselmelerine koruma" },
          { term: "Flatbed Scanner", icon: "🖨️", category: "HARDWARE", matchText: "Basılı sayfayı dijital dosyaya çevirir" }
        ],
        trMeaning: "Donanım Terimleri ve Karşılıkları Eşleştirildi",
        why: "Her donanım parçasının işlevini doğru eşleştirdin: optik fare ışık sensörü kullanır, RAM geçici bellektir, akım koruyucu voltaj dalgalanmalarını önler, tarayıcı belgeyi dijitale aktarır."
      },
      {
        type: "listen",
        prompt: "Listen carefully and pick the term",
        audioFile: "sesler/konu1_soru3.mp3",
        speakText: "Mechanical Keyboard",
        pitch: 1.05,
        rate: 1.0,
        options: ["Mechanical Keyboard", "Laser Printer", "Webcam", "USB Hub"],
        answer: 0,
        trMeaning: "Mekanik Klavye (Her tuşta ayrı fiziksel anahtar mekanizması bulunur)",
        why: "Ses kaydında duyulan terim 'Mechanical Keyboard'dur; yazıcı, web kamerası veya USB çoklayıcı değildir."
      },
      {
        type: "fill",
        prompt: "Hold and drag a word into the blank",
        beforeBlank: "An",
        afterBlank: "detects surface movement using light instead of a rolling ball.",
        options: ["optical mouse", "hard drive", "motherboard", "power cord"],
        answer: 0,
        trMeaning: "Optik fare, dönen bir top yerine ışık kullanarak yüzey hareketini algılar.",
        why: "Cümlede dönen top ('rolling ball') yerine ışık ('light') kullanarak hareketi algılayan donanımdan söz ediliyor; bu ifade 'optical mouse'tur."
      },
      {
        type: "visual",
        prompt: "Identify this computer component",
        options: ["RAM Module", "Hard Disk Drive", "Power Supply", "CPU Cooler"],
        answer: 0,
        trMeaning: "RAM Belleği (Geçici veri depolama modülü)",
        why: "Görselde ince uzun devre kartı üzerinde dizili bellek yongaları ve alt kısımda altın bağlantı pinleri yer alıyor; bu yapı anakarta takılan RAM Modülüne aittir.",
        svg: `<svg viewBox="0 0 120 64" fill="none" stroke="#38bdf8" stroke-width="2.5">
                <rect x="8" y="14" width="104" height="34" rx="4" fill="#142842"/>
                <rect x="16" y="20" width="16" height="20" rx="2" fill="#0ea5e9" stroke="#ffffff" stroke-width="1.5"/>
                <rect x="38" y="20" width="16" height="20" rx="2" fill="#0ea5e9" stroke="#ffffff" stroke-width="1.5"/>
                <rect x="66" y="20" width="16" height="20" rx="2" fill="#0ea5e9" stroke="#ffffff" stroke-width="1.5"/>
                <rect x="88" y="20" width="16" height="20" rx="2" fill="#0ea5e9" stroke="#ffffff" stroke-width="1.5"/>
                <path d="M14 48v5M22 48v5M30 48v5M38 48v5M46 48v5M66 48v5M74 48v5M82 48v5M90 48v5M98 48v5M106 48v5" stroke="#facc15" stroke-width="2.5"/>
              </svg>`
      }
    ]
  },
  {
    id: 1,
    sectionLabel: "SECTION 1 • UNIT 2",
    title: "Software & System Tools",
    theme: "theme-blue",
    icon: "⚙️",
    unlocked: false,
    completed: false,
    questions: [
      {
        type: "audio",
        quote: "When you delete a file, I keep it safe until you empty me. You can still restore it!",
        audioFile: "sesler/konu2_soru1.mp3",
        pitch: 1.1,
        rate: 1.05,
        options: ["Recycle Bin", "Control Panel", "Clipboard", "Task Bar"],
        answer: 0,
        trMeaning: "Geri Dönüşüm Kutusu (Silinen dosyaları geçici tutar)",
        why: "Silinen dosyaları kalıcı olarak silmeden önce saklayan ve geri yüklemeye ('restore') izin veren sistem klasörü Recycle Bin'dir."
      },
      {
        type: "match",
        prompt: "Match each software tool with its meaning",
        pairs: [
          { term: "Recycle Bin", icon: "🗑️", category: "SYSTEM", matchText: "Silinen dosyaları geri yükleme alanı" },
          { term: "Compiler", icon: "⚙️", category: "SOFTWARE", matchText: "Kodu makine diline çevirir" },
          { term: "Device Driver", icon: "🔌", category: "DRIVER", matchText: "Donanım-işletim sistemi köprüsü" },
          { term: "Compress", icon: "📦", category: "ARCHIVE", matchText: "Dosya boyutunu küçültme" }
        ],
        trMeaning: "Yazılım ve Sistem Araçları Eşleştirildi",
        why: "Recycle Bin silinen öğeleri tutar, Compiler kodu derler, Device Driver donanımı işletim sistemine tanıtır, Compress dosya boyutunu küçültür."
      },
      {
        type: "listen",
        prompt: "Listen carefully and pick the term",
        audioFile: "sesler/konu2_soru3.mp3",
        speakText: "Compiler",
        pitch: 1.0,
        rate: 0.95,
        options: ["Screensaver", "Compiler", "Spreadsheet", "Shortcut"],
        answer: 1,
        trMeaning: "Derleyici (Kaynak kodu makine koduna çeviren program)",
        why: "Ses kaydında okunan yazılım terimi 'Compiler'dır."
      },
      {
        type: "fill",
        prompt: "Hold and drag a word into the blank",
        beforeBlank: "You can",
        afterBlank: "a deleted file from the Recycle Bin before it is emptied.",
        options: ["restore", "format", "compile", "encrypt"],
        answer: 0,
        trMeaning: "Geri Dönüşüm Kutusu boşaltılmadan önce silinen bir dosyayı geri yükleyebilirsin.",
        why: "Geri Dönüşüm Kutusundaki ('Recycle Bin') silinmiş bir öğeyi tekrar kullanılabilir hale getirme fiili 'restore'dur."
      },
      {
        type: "visual",
        prompt: "Identify this system utility icon",
        options: ["Archive / Zip", "System Settings", "Power Off", "File Search"],
        answer: 0,
        trMeaning: "Sıkıştırılmış Arşiv Paketi (Dosya boyutunu küçültür)",
        why: "Görselde fermuarlı/bağlı arşiv kutusu simgesi yer alıyor; bu yapı sıkıştırılmış dosya arşivini temsil eder.",
        svg: `<svg viewBox="0 0 120 72" fill="none" stroke="#38bdf8" stroke-width="2.5">
                <rect x="22" y="16" width="76" height="44" rx="8" fill="#142842"/>
                <path d="M54 16v44M66 16v44" stroke="#bae6fd" stroke-dasharray="5 4"/>
                <rect x="51" y="31" width="18" height="14" rx="3" fill="#0ea5e9" stroke="#ffffff"/>
              </svg>`
      }
    ]
  },
  {
    id: 2,
    sectionLabel: "SECTION 1 • UNIT 3",
    title: "The Internet & Security",
    theme: "theme-purple",
    icon: "🌐",
    unlocked: false,
    completed: false,
    questions: [
      {
        type: "audio",
        quote: "Halt! I block unauthorised access to your computer over the internet. Hackers cannot pass me!",
        audioFile: "sesler/konu3_soru1.mp3",
        pitch: 0.8,
        rate: 0.95,
        options: ["Firewall", "Search Engine", "Web Browser", "Plugin"],
        answer: 0,
        trMeaning: "Güvenlik Duvarı (Yetkisiz internet erişimlerini engeller)",
        why: "İnternet üzerinden bilgisayara gelen yetkisiz erişimleri ('unauthorised access') ve saldırganları engelleyen güvenlik sistemine Firewall denir."
      },
      {
        type: "match",
        prompt: "Match each security & web term with its meaning",
        pairs: [
          { term: "Firewall", icon: "🛡️", category: "NETWORK", matchText: "Yetkisiz ağ trafiğini engeller" },
          { term: "Cookies", icon: "🍪", category: "WEB", matchText: "Oturum ve tercih verilerini saklar" },
          { term: "Phishing", icon: "🎣", category: "SECURITY", matchText: "Sahte iletişimle veri avı" },
          { term: "Keystroke Logger", icon: "⌨️", category: "MALWARE", matchText: "Klavye vuruşlarını gizlice kaydeder" }
        ],
        trMeaning: "İnternet ve Güvenlik Terimleri Eşleştirildi",
        why: "Firewall ağ trafiğini filtreler, Cookies tarayıcı tercihlerini tutar, Phishing oltalama saldırısıdır, Keystroke Logger tuş vuruşlarını kaydeder."
      },
      {
        type: "listen",
        prompt: "Listen carefully and pick the term",
        audioFile: "sesler/konu3_soru3.mp3",
        speakText: "Phishing",
        pitch: 0.9,
        rate: 0.95,
        options: ["Phishing", "Bookmark", "Wallpaper", "Broadband"],
        answer: 0,
        trMeaning: "Oltalama Saldırısı (Sahte iletişimle bilgi ele geçirme yöntemi)",
        why: "Ses kaydında söylenen güvenlik terimi 'Phishing'dir."
      },
      {
        type: "fill",
        prompt: "Hold and drag a word into the blank",
        beforeBlank: "A",
        afterBlank: "blocks unauthorised traffic coming into your network.",
        options: ["firewall", "bookmark", "browser", "toolbar"],
        answer: 0,
        trMeaning: "Güvenlik duvarı, ağınıza gelen yetkisiz trafiği engeller.",
        why: "Ağa veya bilgisayara gelen yetkisiz trafiği ('unauthorised traffic') filtreleyip engelleyen bileşen 'firewall'dır."
      },
      {
        type: "visual",
        prompt: "Identify this security concept",
        options: ["Firewall Shield", "Cloud Bucket", "Wi-Fi Router", "Email Inbox"],
        answer: 0,
        trMeaning: "Güvenlik Duvarı Kalkanı (Ağ koruma katmanı)",
        why: "Görselde merkezi koruma kalkanı ve yatay engelleme çizgileri bulunuyor; bu simge Firewall korumasını gösterir.",
        svg: `<svg viewBox="0 0 120 72" fill="none" stroke="#38bdf8" stroke-width="2.5">
                <path d="M60 12 L92 24 V42 C92 56, 78 63, 60 66 C42 63, 28 56, 28 42 V24 Z" fill="#142842"/>
                <path d="M44 36 H76 M48 45 H72" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
              </svg>`
      }
    ]
  },
  {
    id: 3,
    sectionLabel: "SECTION 2 • UNIT 4",
    title: "Networking & Cloud",
    theme: "theme-teal",
    icon: "☁️",
    unlocked: false,
    completed: false,
    questions: [
      {
        type: "audio",
        quote: "I translate human-friendly domain names like codelingo.app into IP addresses.",
        audioFile: "sesler/konu4_soru1.mp3",
        pitch: 1.05,
        rate: 1.0,
        options: ["DNS", "VPN", "DHCP", "SSH"],
        answer: 0,
        trMeaning: "Alan Adı Sistemi (Alan adlarını IP adreslerine çevirir)",
        why: "İpucunda alan adlarını IP adreslerine dönüştürmekten söz ediliyor; bu servis DNS'tir."
      },
      {
        type: "match",
        prompt: "Match each networking & cloud term",
        pairs: [
          { term: "DNS", icon: "🧭", category: "NETWORK", matchText: "Alan adını IP adresine çevirir" },
          { term: "VPN", icon: "🔐", category: "SECURITY", matchText: "Şifreli sanal ağ tüneli kurar" },
          { term: "Latency", icon: "⏱️", category: "CLOUD", matchText: "Veri gidiş-dönüş gecikme süresi" },
          { term: "Load Balancer", icon: "⚖️", category: "INFRA", matchText: "Trafiği sunuculara dağıtır" }
        ],
        trMeaning: "Ağ ve Bulut Terimleri Eşleştirildi",
        why: "DNS adres çözümleme yapar, VPN tünel şifreler, Latency gecikmeyi ifade eder, Load Balancer trafiği dengeler."
      },
      {
        type: "listen",
        prompt: "Listen carefully and pick the term",
        audioFile: "sesler/konu4_soru3.mp3",
        speakText: "Virtual Private Network",
        pitch: 1.0,
        rate: 0.95,
        options: ["Virtual Private Network", "Local Host", "Packet Loss", "Subnet Mask"],
        answer: 0,
        trMeaning: "Sanal Özel Ağ (VPN)",
        why: "Ses kaydında okunan ağ terimi 'Virtual Private Network'tür."
      },
      {
        type: "fill",
        prompt: "Hold and drag a word into the blank",
        beforeBlank: "A",
        afterBlank: "distributes incoming requests across multiple servers.",
        options: ["load balancer", "gateway", "repeater", "proxy cache"],
        answer: 0,
        trMeaning: "Yük dengeleyici, gelen istekleri birden fazla sunucuya dağıtır.",
        why: "Gelen trafiği ('incoming requests') sunucular arasında paylaştıran yapı 'load balancer'dır."
      },
      {
        type: "visual",
        prompt: "Identify this network topology element",
        options: ["Cloud Node", "USB Flash", "Audio Jack", "SATA Cable"],
        answer: 0,
        trMeaning: "Bulut Düğümü (Uzak sunucu ve depolama katmanı)",
        why: "Görselde bulut konteyneri içinde veri akış düğümleri yer alıyor; bu yapı Cloud Node'u temsil eder.",
        svg: `<svg viewBox="0 0 120 72" fill="none" stroke="#38bdf8" stroke-width="2.5">
                <path d="M36 52 H84 A16 16 0 0 0 88 21 A22 22 0 0 0 45 19 A14 14 0 0 0 36 52 Z" fill="#142842"/>
                <circle cx="48" cy="36" r="4" fill="#38bdf8"/>
                <circle cx="72" cy="36" r="4" fill="#bae6fd"/>
                <path d="M52 36 H68" stroke="#e0f2fe"/>
              </svg>`
      }
    ]
  },
  {
    id: 4,
    sectionLabel: "SECTION 2 • UNIT 5",
    title: "Programming & Databases",
    theme: "theme-indigo",
    icon: "🗄️",
    unlocked: false,
    completed: false,
    questions: [
      {
        type: "audio",
        quote: "I uniquely identify every row in a database table and cannot contain NULL values.",
        audioFile: "sesler/konu5_soru1.mp3",
        pitch: 1.0,
        rate: 1.0,
        options: ["Primary Key", "Foreign Key", "Index View", "Trigger"],
        answer: 0,
        trMeaning: "Birincil Anahtar (Tablodaki her satırı benzersiz tanımlar)",
        why: "Tablodaki her satırı tekil olarak tanımlayan ve NULL alamayan kısıt Primary Key'dir."
      },
      {
        type: "match",
        prompt: "Match each programming & DB term",
        pairs: [
          { term: "Primary Key", icon: "🔑", category: "DATABASE", matchText: "Satırı benzersiz tanımlar" },
          { term: "API Endpoint", icon: "🔗", category: "BACKEND", matchText: "İstek kabul eden servis adresi" },
          { term: "Repository", icon: "🌿", category: "GIT", matchText: "Kaynak kod ve geçmiş deposu" },
          { term: "Debugger", icon: "🐞", category: "TOOLS", matchText: "Çalışma anında hatayı izler" }
        ],
        trMeaning: "Programlama ve Veritabanı Terimleri Eşleştirildi",
        why: "Primary Key tekillik sağlar, API Endpoint istek karşılar, Repository sürüm geçmişini tutar, Debugger kodu adım adım inceler."
      },
      {
        type: "listen",
        prompt: "Listen carefully and pick the term",
        audioFile: "sesler/konu5_soru3.mp3",
        speakText: "Database Query",
        pitch: 0.95,
        rate: 0.95,
        options: ["Database Query", "Screen Buffer", "Frame Rate", "Syntax Tree"],
        answer: 0,
        trMeaning: "Veritabanı Sorgusu",
        why: "Ses kaydında okunan terim 'Database Query'dir."
      },
      {
        type: "fill",
        prompt: "Hold and drag a word into the blank",
        beforeBlank: "A",
        afterBlank: "references a primary key in another table to link records.",
        options: ["foreign key", "stored proc", "schema", "cursor"],
        answer: 0,
        trMeaning: "Yabancı anahtar, kayıtları ilişkilendirmek için başka tablodaki birincil anahtara referans verir.",
        why: "Tablolar arası ilişki kuran referans alanı 'foreign key'dir."
      },
      {
        type: "visual",
        prompt: "Identify this database schema diagram",
        options: ["Relational Table", "Audio Waveform", "Circuit Gate", "Git Branch"],
        answer: 0,
        trMeaning: "İlişkisel Tablo (Satır ve sütun yapısında veri)",
        why: "Görselde başlık satırı ve hücre ızgarası bulunuyor; bu yapı ilişkisel veritabanı tablosunu gösterir.",
        svg: `<svg viewBox="0 0 120 72" fill="none" stroke="#38bdf8" stroke-width="2.5">
                <rect x="20" y="14" width="80" height="44" rx="6" fill="#142842"/>
                <line x1="20" y1="28" x2="100" y2="28" stroke="#38bdf8"/>
                <line x1="52" y1="14" x2="52" y2="58" stroke="#64748b"/>
                <line x1="20" y1="43" x2="100" y2="43" stroke="#64748b"/>
              </svg>`
      }
    ]
  }
];

let xp = 0;
let hearts = 5;
let currentUnitIndex = 0;
let currentQuestionIndex = 0;
let selectedOption = null;
let placedWordIndex = null;
let matchSelectedLeft = null;
let matchSelectedRight = null;
let matchedPairIds = new Set();
let matchMistakeCount = 0;
let correctAnswersInLesson = 0;
let lessonMistakes = [];
let currentMistakeIndex = 0;
let currentAudio = null;
let typingTimer = null;
let blackoutTimer = null;
let activeTabName = "game";
let activeDragState = null;

const appSettings = {
  sfx: true,
  glitchFeedback: true,
  autoVoice: true,
  voiceSpeed: 1.0
};

function syncNavPill(tabName = activeTabName) {
  const nav = document.getElementById("bottom-nav");
  const pill = document.getElementById("nav-sliding-pill");
  const targetBtn = document.getElementById(tabName === "settings" ? "nav-settings" : "nav-game");

  if (!nav || !pill || !targetBtn) return;

  const navRect = nav.getBoundingClientRect();
  const btnRect = targetBtn.getBoundingClientRect();

  if (btnRect.width === 0) return;

  const offsetX = btnRect.left - navRect.left;
  pill.style.width = `${btnRect.width}px`;
  pill.style.transform = `translateX(${offsetX}px)`;
}

window.addEventListener("resize", () => {
  syncNavPill(activeTabName);
});

function getOrCreateBlackout() {
  let blackout = document.getElementById("intro-blackout");
  if (!blackout) {
    blackout = document.createElement("div");
    blackout.id = "intro-blackout";
    blackout.className = "intro-blackout fade-out";
    const shell = document.querySelector(".app-shell") || document.body;
    shell.prepend(blackout);
  }
  return blackout;
}

function triggerBlackoutTransition({ holdMs = 550, revealCallback, fadeDurationMs = 1500 }) {
  clearTimeout(blackoutTimer);
  const blackout = getOrCreateBlackout();

  blackout.style.transitionDuration = "0.45s";
  blackout.classList.remove("fade-out");
  blackout.classList.add("solid");

  blackoutTimer = setTimeout(() => {
    if (typeof revealCallback === "function") {
      revealCallback();
    }

    requestAnimationFrame(() => {
      blackout.style.transitionDuration = `${fadeDurationMs}ms`;
      blackout.classList.remove("solid");
      blackout.classList.add("fade-out");
    });
  }, holdMs);
}

window.addEventListener("DOMContentLoaded", () => {
  const blackout = getOrCreateBlackout();
  const welcome = document.getElementById("welcome-screen");

  setTimeout(() => {
    if (welcome) welcome.classList.add("reveal");
    if (blackout) {
      blackout.style.transitionDuration = "2.2s";
      blackout.classList.add("fade-out");
    }
  }, 650);
});

function triggerWrongGlitchFeedback(cardElements = []) {
  if (!appSettings.glitchFeedback) return;

  cardElements.forEach((el) => {
    if (!el) return;
    el.classList.remove("wrong-card-glitch");
    void el.offsetWidth;
    el.classList.add("wrong-card-glitch");
    setTimeout(() => {
      el.classList.remove("wrong-card-glitch");
    }, 480);
  });
}

function triggerCorrectCyanHalo(cardElements = []) {
  cardElements.forEach((el) => {
    if (!el) return;
    el.classList.remove("correct-card-glow");
    void el.offsetWidth;
    el.classList.add("correct-card-glow");
  });
}

function getOwlMascotSVG(mood = "normal") {
  let eyesAndFace = "";

  if (mood === "happy") {
    eyesAndFace = `
      <path d="M25 46 Q32 37 39 46" stroke="#0c4a6e" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <path d="M61 46 Q68 37 75 46" stroke="#0c4a6e" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <ellipse cx="24" cy="54" rx="4.5" ry="2.5" fill="#38bdf8" opacity="0.8"/>
      <ellipse cx="76" cy="54" rx="4.5" ry="2.5" fill="#38bdf8" opacity="0.8"/>
      <path d="M46 53 L50 61 L54 53 Z" fill="#e0f2fe" stroke="#0c4a6e" stroke-width="2" stroke-linejoin="round"/>
    `;
  } else if (mood === "sad") {
    eyesAndFace = `
      <circle cx="32" cy="48" r="7.5" fill="#0c4a6e"/>
      <circle cx="30" cy="46" r="2.2" fill="#ffffff"/>
      <circle cx="68" cy="48" r="7.5" fill="#0c4a6e"/>
      <circle cx="66" cy="46" r="2.2" fill="#ffffff"/>
      <path d="M22 36 L40 42" stroke="#0c4a6e" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M78 36 L60 42" stroke="#0c4a6e" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M24 55 Q21 63 24 66 Q27 63 24 55 Z" fill="#38bdf8"/>
      <path d="M46 56 L50 63 L54 56 Z" fill="#bae6fd" stroke="#0c4a6e" stroke-width="2" stroke-linejoin="round"/>
    `;
  } else {
    eyesAndFace = `
      <circle cx="33" cy="46" r="8.5" fill="#0c4a6e"/>
      <circle cx="30" cy="43" r="3" fill="#ffffff"/>
      <circle cx="67" cy="46" r="8.5" fill="#0c4a6e"/>
      <circle cx="64" cy="43" r="3" fill="#ffffff"/>
      <path d="M46 52 L50 61 L54 52 Z" fill="#e0f2fe" stroke="#0c4a6e" stroke-width="2" stroke-linejoin="round"/>
    `;
  }

  return `
    <svg class="owl-mascot" viewBox="0 0 100 100" fill="none">
      <path d="M18 48 C18 22, 82 22, 82 48" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
      <path d="M35 24 C45 20, 55 20, 65 24" stroke="#bae6fd" stroke-width="8" stroke-linecap="round"/>
      <rect x="8" y="38" width="11" height="24" rx="5" fill="#ffffff" stroke="#0c4a6e" stroke-width="2.5"/>
      <rect x="81" y="38" width="11" height="24" rx="5" fill="#ffffff" stroke="#0c4a6e" stroke-width="2.5"/>
      <path d="M24 27 L36 33 L64 33 L76 27 L77 52 C77 72, 65 82, 50 82 C35 82, 23 72, 23 52 Z" fill="#0ea5e9" stroke="#0c4a6e" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="33" cy="47" r="16" fill="#e0f2fe" stroke="#0c4a6e" stroke-width="3"/>
      <circle cx="67" cy="47" r="16" fill="#e0f2fe" stroke="#0c4a6e" stroke-width="3"/>
      ${eyesAndFace}
    </svg>
  `;
}

function updateSettings() {
  appSettings.sfx = document.getElementById("toggle-sfx").checked;
  appSettings.glitchFeedback = document.getElementById("toggle-glitch-feedback").checked;
  appSettings.autoVoice = document.getElementById("toggle-autovoice").checked;
  appSettings.voiceSpeed = parseFloat(document.getElementById("voice-speed").value);
  document.getElementById("speed-label").textContent = `${appSettings.voiceSpeed.toFixed(1)}x`;
}

function refillHearts() {
  hearts = 5;
  document.getElementById("hearts-count").textContent = hearts;
  playSoundEffect("correct");
}

function resetProgress() {
  xp = 0;
  hearts = 5;
  units.forEach((u, idx) => {
    u.unlocked = idx === 0;
    u.completed = false;
  });
  renderSectionsMap();
  switchTab("game");
}

function switchTab(tabName) {
  activeTabName = tabName;
  const tabGame = document.getElementById("tab-game");
  const tabSettings = document.getElementById("tab-settings");
  const navGame = document.getElementById("nav-game");
  const navSettings = document.getElementById("nav-settings");

  if (tabName === "game") {
    tabGame.classList.remove("hidden");
    tabSettings.classList.add("hidden");
    navGame.classList.add("active");
    navSettings.classList.remove("active");
    renderSectionsMap();
  } else {
    tabGame.classList.add("hidden");
    tabSettings.classList.remove("hidden");
    navGame.classList.remove("active");
    navSettings.classList.add("active");
  }

  requestAnimationFrame(() => syncNavPill(tabName));
}

function playGlitchSound() {
  if (!appSettings.sfx || !appSettings.glitchFeedback) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = "sawtooth";
    const now = ctx.currentTime;
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.setValueAtTime(620, now + 0.06);
    osc.frequency.setValueAtTime(210, now + 0.13);
    osc.frequency.setValueAtTime(890, now + 0.2);
    osc.frequency.setValueAtTime(340, now + 0.28);

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.38);

    osc.start(now);
    osc.stop(now + 0.38);
  } catch (e) {}
}

function playSoundEffect(type) {
  if (!appSettings.sfx) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === "correct") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } else {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(180, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(130, ctx.currentTime + 0.25);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.28);
      osc.start();
      osc.stop(ctx.currentTime + 0.28);
    }
  } catch (e) {}
}

function enterPathScreen() {
  const welcome = document.getElementById("welcome-screen");
  const mainScreen = document.getElementById("main-app-screen");

  playGlitchSound();
  welcome.classList.add("glitch-active");

  setTimeout(() => {
    welcome.classList.add("hidden");
    welcome.classList.remove("glitch-active");
    mainScreen.classList.remove("hidden");
    switchTab("game");
    setTimeout(() => syncNavPill("game"), 40);
  }, 580);
}

function renderSectionsMap() {
  document.getElementById("xp-count").textContent = xp;
  document.getElementById("hearts-count").textContent = hearts;

  const feed = document.getElementById("sections-feed");
  feed.innerHTML = "";

  units.forEach((unit, idx) => {
    const sectionDiv = document.createElement("div");
    sectionDiv.className = "unit-section";
    sectionDiv.id = `unit-section-${idx}`;

    const banner = document.createElement("div");
    banner.className = `unit-banner ${unit.unlocked ? unit.theme : "locked-banner"}`;
    banner.innerHTML = `
      <span class="unit-label">${unit.sectionLabel}</span>
      <h2>${unit.title}</h2>
    `;
    sectionDiv.appendChild(banner);

    const nodeWrapper = document.createElement("div");
    nodeWrapper.className = "path-node-wrapper";

    if (unit.unlocked && !unit.completed) {
      const tooltip = document.createElement("div");
      tooltip.className = "start-tooltip";
      tooltip.textContent = "START";
      nodeWrapper.appendChild(tooltip);
    }

    const btn = document.createElement("button");
    btn.className = "path-node " + (unit.completed ? "completed" : unit.unlocked ? "unlocked" : "locked");
    btn.textContent = unit.unlocked ? unit.icon : "🔒";

    if (unit.completed) {
      const badge = document.createElement("span");
      badge.className = "completed-star-badge";
      badge.textContent = "★";
      btn.appendChild(badge);
    }

    btn.onclick = () => {
      if (unit.unlocked) startUnit(idx, btn);
    };

    const label = document.createElement("span");
    label.className = "node-title" + (unit.completed ? " completed-label" : "");
    label.textContent = unit.completed ? "Completed ⭐" : unit.unlocked ? "Tap to Start" : "Locked";

    nodeWrapper.appendChild(btn);
    nodeWrapper.appendChild(label);
    sectionDiv.appendChild(nodeWrapper);

    if (idx < units.length - 1) {
      const nextUnit = units[idx + 1];
      const connector = document.createElement("div");
      connector.className = "connector-track";

      let pathClass = "path-dots-locked";
      if (unit.completed && nextUnit.unlocked && !nextUnit.completed) {
        pathClass = "path-dots-active";
      } else if (nextUnit.completed) {
        pathClass = "path-dots-completed";
      }

      const curvePath = idx % 2 === 0
        ? "M 70 4 C 125 28, 125 58, 70 82"
        : "M 70 4 C 15 28, 15 58, 70 82";

      connector.innerHTML = `
        <svg viewBox="0 0 140 86">
          <path d="${curvePath}" class="${pathClass}" />
        </svg>
      `;
      sectionDiv.appendChild(connector);
    }

    feed.appendChild(sectionDiv);
  });
}

function startUnit(unitIdx, btnElement) {
  if (hearts <= 0) {
    hearts = 5;
  }
  currentUnitIndex = unitIdx;
  currentQuestionIndex = 0;
  correctAnswersInLesson = 0;
  lessonMistakes = [];
  currentMistakeIndex = 0;

  const mainScreen = document.getElementById("main-app-screen");
  const lessonScreen = document.getElementById("lesson-screen");

  if (btnElement) {
    btnElement.classList.add("node-glitching");
  }

  lessonScreen.classList.remove("reveal");

  triggerBlackoutTransition({
    holdMs: 650,
    fadeDurationMs: 1650,
    revealCallback: () => {
      if (btnElement) {
        btnElement.classList.remove("node-glitching");
      }
      mainScreen.classList.add("hidden");
      lessonScreen.classList.remove("hidden");
      loadLessonQuestion();
      requestAnimationFrame(() => {
        lessonScreen.classList.add("reveal");
      });
    }
  });
}

function typeWriterEffect(text, element) {
  clearInterval(typingTimer);
  element.textContent = "";
  let i = 0;
  typingTimer = setInterval(() => {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
    } else {
      clearInterval(typingTimer);
    }
  }, 20);
}

function setCheckButtonEnabled(enabled) {
  const checkBtn = document.getElementById("check-btn");
  checkBtn.disabled = !enabled;
  checkBtn.className = enabled ? "duo-btn duo-btn-green" : "duo-btn duo-btn-disabled";
}

function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderMatchPairsQuestion(q) {
  const matchArea = document.getElementById("match-pairs-area");
  const leftCol = document.getElementById("match-left-col");
  const rightCol = document.getElementById("match-right-col");
  const statusBar = document.getElementById("match-status-bar");

  matchArea.classList.remove("hidden");
  matchSelectedLeft = null;
  matchSelectedRight = null;
  matchedPairIds = new Set();
  matchMistakeCount = 0;
  selectedOption = null;
  setCheckButtonEnabled(false);

  const pairs = q.pairs.slice(0, 4);
  statusBar.textContent = `0 / ${pairs.length} pairs matched`;

  const leftItems = shuffleArray(pairs.map((p, idx) => ({
    id: idx,
    label: p.term,
    icon: p.icon || "🔹",
    category: p.category || "TERM"
  })));
  const rightItems = shuffleArray(pairs.map((p, idx) => ({ id: idx, label: p.matchText })));

  leftCol.innerHTML = "";
  rightCol.innerHTML = "";

  const evaluateMatchSelection = () => {
    if (matchSelectedLeft === null || matchSelectedRight === null) return;

    const leftBtn = document.getElementById(`match-left-${matchSelectedLeft}`);
    const rightBtn = document.getElementById(`match-right-${matchSelectedRight}`);

    if (matchSelectedLeft === matchSelectedRight) {
      const pairId = matchSelectedLeft;
      matchedPairIds.add(pairId);
      playSoundEffect("correct");

      if (leftBtn) {
        leftBtn.disabled = true;
        leftBtn.classList.remove("selected");
        leftBtn.classList.add("matched-vanish");
      }
      if (rightBtn) {
        rightBtn.disabled = true;
        rightBtn.classList.remove("selected");
        rightBtn.classList.add("matched-vanish");
      }

      matchSelectedLeft = null;
      matchSelectedRight = null;
      statusBar.textContent = `${matchedPairIds.size} / ${pairs.length} pairs matched`;

      if (matchedPairIds.size === pairs.length) {
        selectedOption = true;
        statusBar.textContent = "All pairs matched! Tap CHECK to continue";
        setCheckButtonEnabled(true);
      }
    } else {
      matchMistakeCount++;
      playSoundEffect("wrong");
      triggerWrongGlitchFeedback([leftBtn, rightBtn]);

      if (leftBtn) leftBtn.classList.remove("selected");
      if (rightBtn) rightBtn.classList.remove("selected");
      matchSelectedLeft = null;
      matchSelectedRight = null;
    }
  };

  leftItems.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "match-card";
    btn.id = `match-left-${item.id}`;
    btn.innerHTML = `
      <span class="match-term-icon">${item.icon}</span>
      <span class="match-term-meta">
        <span class="match-cat-badge">${item.category}</span>
        <span class="match-term-title">${item.label}</span>
      </span>
    `;
    btn.onclick = () => {
      if (matchedPairIds.has(item.id)) return;
      document.querySelectorAll("#match-left-col .match-card").forEach((c) => c.classList.remove("selected"));
      matchSelectedLeft = item.id;
      btn.classList.add("selected");
      evaluateMatchSelection();
    };
    leftCol.appendChild(btn);
  });

  rightItems.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "match-card";
    btn.id = `match-right-${item.id}`;
    btn.textContent = item.label;
    btn.onclick = () => {
      if (matchedPairIds.has(item.id)) return;
      document.querySelectorAll("#match-right-col .match-card").forEach((c) => c.classList.remove("selected"));
      matchSelectedRight = item.id;
      btn.classList.add("selected");
      evaluateMatchSelection();
    };
    rightCol.appendChild(btn);
  });
}

function renderFillBlankQuestion(q) {
  const fillArea = document.getElementById("fill-blank-area");
  const sentenceBox = document.getElementById("fill-sentence-box");
  const bankContainer = document.getElementById("word-bank-container");

  fillArea.classList.remove("hidden");
  placedWordIndex = null;
  selectedOption = null;
  setCheckButtonEnabled(false);

  sentenceBox.innerHTML = `
    <span>${q.beforeBlank}</span>
    <span id="blank-drop-slot" class="blank-drop-slot">____</span>
    <span>${q.afterBlank}</span>
  `;

  const dropSlot = document.getElementById("blank-drop-slot");

  dropSlot.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropSlot.classList.add("drag-over");
  });

  dropSlot.addEventListener("dragleave", () => {
    dropSlot.classList.remove("drag-over");
  });

  dropSlot.addEventListener("drop", (e) => {
    e.preventDefault();
    dropSlot.classList.remove("drag-over");
    const idx = parseInt(e.dataTransfer.getData("text/plain"), 10);
    if (!Number.isNaN(idx)) {
      assignWordToBlank(idx);
    }
  });

  dropSlot.addEventListener("pointerdown", (e) => {
    if (placedWordIndex === null) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    startPlacedWordDragOut(placedWordIndex, dropSlot, e);
  });

  bankContainer.innerHTML = "";
  q.options.forEach((word, index) => {
    const chip = document.createElement("div");
    chip.className = "word-chip";
    chip.id = `word-chip-${index}`;
    chip.textContent = word;
    chip.draggable = true;

    chip.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", String(index));
      chip.classList.add("dragging");
    });

    chip.addEventListener("dragend", () => {
      chip.classList.remove("holding", "dragging");
      document.getElementById("blank-drop-slot")?.classList.remove("drag-over");
    });

    chip.addEventListener("pointerdown", (e) => {
      if (chip.classList.contains("used")) return;
      if (e.pointerType === "mouse" && e.button !== 0) return;
      startPointerDrag(index, chip, e);
    });

    bankContainer.appendChild(chip);
  });
}

function startPointerDrag(index, chipEl, startEvent) {
  const wordText = chipEl.textContent;
  chipEl.classList.add("holding");

  const ghost = document.createElement("div");
  ghost.className = "floating-drag-ghost";
  ghost.textContent = wordText;
  ghost.style.left = `${startEvent.clientX}px`;
  ghost.style.top = `${startEvent.clientY}px`;
  document.body.appendChild(ghost);

  activeDragState = {
    index,
    chipEl,
    ghost,
    startX: startEvent.clientX,
    startY: startEvent.clientY,
    dragConfirmed: false
  };

  const onPointerMove = (moveEvent) => {
    if (!activeDragState) return;
    const dx = Math.abs(moveEvent.clientX - activeDragState.startX);
    const dy = Math.abs(moveEvent.clientY - activeDragState.startY);

    if (dx > 8 || dy > 8) {
      activeDragState.dragConfirmed = true;
      activeDragState.chipEl.classList.remove("holding");
      activeDragState.chipEl.classList.add("dragging");
    }

    activeDragState.ghost.style.left = `${moveEvent.clientX}px`;
    activeDragState.ghost.style.top = `${moveEvent.clientY}px`;

    const dropSlot = document.getElementById("blank-drop-slot");
    if (dropSlot && activeDragState.dragConfirmed) {
      const rect = dropSlot.getBoundingClientRect();
      const pad = 18;
      const isOver =
        moveEvent.clientX >= rect.left - pad &&
        moveEvent.clientX <= rect.right + pad &&
        moveEvent.clientY >= rect.top - pad &&
        moveEvent.clientY <= rect.bottom + pad;
      dropSlot.classList.toggle("drag-over", isOver);
    }
  };

  const onPointerUp = (upEvent) => {
    if (!activeDragState) return;
    const state = activeDragState;
    activeDragState = null;

    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", onPointerUp);
    window.removeEventListener("pointercancel", onPointerUp);

    state.ghost.remove();
    state.chipEl.classList.remove("holding", "dragging");

    const dropSlot = document.getElementById("blank-drop-slot");
    if (dropSlot) {
      dropSlot.classList.remove("drag-over");
      const rect = dropSlot.getBoundingClientRect();
      const pad = 20;
      const droppedOnSlot =
        upEvent.clientX >= rect.left - pad &&
        upEvent.clientX <= rect.right + pad &&
        upEvent.clientY >= rect.top - pad &&
        upEvent.clientY <= rect.bottom + pad;

      if (state.dragConfirmed && droppedOnSlot) {
        assignWordToBlank(state.index);
      }
    }
  };

  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
  window.addEventListener("pointercancel", onPointerUp);
}

function startPlacedWordDragOut(wordIdx, slotEl, startEvent) {
  const q = units[currentUnitIndex].questions[currentQuestionIndex];
  const wordText = q.options[wordIdx];

  const ghost = document.createElement("div");
  ghost.className = "floating-drag-ghost";
  ghost.textContent = wordText;
  ghost.style.left = `${startEvent.clientX}px`;
  ghost.style.top = `${startEvent.clientY}px`;
  document.body.appendChild(ghost);

  activeDragState = {
    index: wordIdx,
    slotEl,
    ghost,
    startX: startEvent.clientX,
    startY: startEvent.clientY,
    dragConfirmed: false
  };

  const onPointerMove = (moveEvent) => {
    if (!activeDragState) return;
    const dx = Math.abs(moveEvent.clientX - activeDragState.startX);
    const dy = Math.abs(moveEvent.clientY - activeDragState.startY);
    if (dx > 8 || dy > 8) {
      activeDragState.dragConfirmed = true;
    }
    activeDragState.ghost.style.left = `${moveEvent.clientX}px`;
    activeDragState.ghost.style.top = `${moveEvent.clientY}px`;
  };

  const onPointerUp = (upEvent) => {
    if (!activeDragState) return;
    const state = activeDragState;
    activeDragState = null;

    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", onPointerUp);
    window.removeEventListener("pointercancel", onPointerUp);

    state.ghost.remove();

    const rect = state.slotEl.getBoundingClientRect();
    const stillInsideSlot =
      upEvent.clientX >= rect.left &&
      upEvent.clientX <= rect.right &&
      upEvent.clientY >= rect.top &&
      upEvent.clientY <= rect.bottom;

    if (state.dragConfirmed && !stillInsideSlot) {
      clearPlacedWord();
    }
  };

  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
  window.addEventListener("pointercancel", onPointerUp);
}

function assignWordToBlank(wordIdx) {
  const q = units[currentUnitIndex].questions[currentQuestionIndex];
  if (q.type !== "fill") return;

  if (placedWordIndex !== null) {
    document.getElementById(`word-chip-${placedWordIndex}`)?.classList.remove("used");
  }

  placedWordIndex = wordIdx;
  selectedOption = wordIdx;

  const chip = document.getElementById(`word-chip-${wordIdx}`);
  if (chip) chip.classList.add("used");

  const slot = document.getElementById("blank-drop-slot");
  if (slot) {
    slot.textContent = q.options[wordIdx];
    slot.classList.add("filled");
    slot.style.animation = "none";
    requestAnimationFrame(() => {
      slot.style.animation = "buttonPop 0.32s cubic-bezier(0.34, 1.56, 0.64, 1)";
    });
  }

  setCheckButtonEnabled(true);
}

function clearPlacedWord() {
  const q = units[currentUnitIndex].questions[currentQuestionIndex];
  if (q.type !== "fill" || placedWordIndex === null) return;

  document.getElementById(`word-chip-${placedWordIndex}`)?.classList.remove("used");
  placedWordIndex = null;
  selectedOption = null;

  const slot = document.getElementById("blank-drop-slot");
  if (slot) {
    slot.textContent = "____";
    slot.classList.remove("filled");
  }

  setCheckButtonEnabled(false);
}

function renderChoiceOptions(q, container) {
  container.innerHTML = "";
  q.options.forEach((optText, index) => {
    const btn = document.createElement("button");
    btn.className = "duo-option";
    btn.innerHTML = `<span class="option-num">${index + 1}</span> <span>${optText}</span>`;
    btn.onclick = () => selectOption(index, btn);
    container.appendChild(btn);
  });
}

function loadLessonQuestion() {
  selectedOption = null;
  placedWordIndex = null;
  matchSelectedLeft = null;
  matchSelectedRight = null;
  matchedPairIds = new Set();
  matchMistakeCount = 0;
  clearInterval(typingTimer);

  const unit = units[currentUnitIndex];
  const q = unit.questions[currentQuestionIndex];

  document.getElementById("feedback-drawer").classList.add("hidden");
  document.getElementById("check-footer").classList.remove("hidden");
  setCheckButtonEnabled(false);

  document.getElementById("lesson-hearts-count").textContent = hearts;
  const pct = (currentQuestionIndex / unit.questions.length) * 100;
  document.getElementById("lesson-progress").style.width = `${pct}%`;

  const promptEl = document.querySelector(".prompt-title");
  const charRow = document.querySelector(".character-row");
  const listenBox = document.getElementById("listen-only-box");
  const visualBox = document.getElementById("visual-question-box");
  const fillArea = document.getElementById("fill-blank-area");
  const matchArea = document.getElementById("match-pairs-area");
  const optionsContainer = document.getElementById("options-container");
  const avatarBox = document.getElementById("char-avatar");
  const speakerBtn = document.getElementById("speaker-btn");

  avatarBox.className = "avatar-circle owl-neutral";
  avatarBox.innerHTML = getOwlMascotSVG("normal");

  listenBox.classList.add("hidden");
  visualBox.classList.add("hidden");
  fillArea.classList.add("hidden");
  matchArea.classList.add("hidden");
  optionsContainer.innerHTML = "";

  if (q.type === "visual") {
    promptEl.textContent = q.prompt || "Identify this hardware part";
    charRow.classList.add("hidden");
    visualBox.classList.remove("hidden");
    visualBox.innerHTML = q.svg;
    renderChoiceOptions(q, optionsContainer);
  } else if (q.type === "fill") {
    promptEl.textContent = q.prompt || "Hold and drag a word into the blank";
    charRow.classList.remove("hidden");
    speakerBtn.classList.add("hidden");
    typeWriterEffect("Press, hold, and slide the matching word into the blank space.", document.getElementById("quote-text"));
    renderFillBlankQuestion(q);
  } else if (q.type === "match") {
    promptEl.textContent = q.prompt || "Match terms with their meanings";
    charRow.classList.add("hidden");
    renderMatchPairsQuestion(q);
  } else if (q.type === "listen") {
    promptEl.textContent = q.prompt || "Listen and choose the matching option";
    charRow.classList.add("hidden");
    listenBox.classList.remove("hidden");
    renderChoiceOptions(q, optionsContainer);

    if (appSettings.autoVoice) {
      speakCurrentQuote();
    }
  } else {
    promptEl.textContent = "Listen and identify the term";
    charRow.classList.remove("hidden");
    speakerBtn.classList.remove("hidden");
    typeWriterEffect(`"${q.quote}"`, document.getElementById("quote-text"));
    renderChoiceOptions(q, optionsContainer);

    if (appSettings.autoVoice) {
      speakCurrentQuote();
    }
  }
}

function selectOption(index, btnElement) {
  selectedOption = index;
  document.querySelectorAll(".duo-option").forEach((b) => b.classList.remove("selected"));
  btnElement.classList.add("selected");
  setCheckButtonEnabled(true);
}

function speakCurrentQuote() {
  const q = units[currentUnitIndex].questions[currentQuestionIndex];
  if (q.type !== "audio" && q.type !== "listen") return;

  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
  if (window.speechSynthesis) window.speechSynthesis.cancel();

  const bigListenBtn = document.getElementById("listen-big-btn");
  if (q.type === "listen" && bigListenBtn) {
    bigListenBtn.classList.add("playing");
  }

  const clearPlayingState = () => {
    bigListenBtn?.classList.remove("playing");
  };

  const spokenText = q.type === "listen"
    ? (q.speakText || q.quote || q.options[q.answer])
    : q.quote;

  const fallbackTTS = () => {
    if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") {
      clearPlayingState();
      return;
    }
    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.lang = "en-US";
    utterance.pitch = q.pitch || 1.0;
    utterance.rate = (q.rate || 1.0) * appSettings.voiceSpeed;
    utterance.onend = clearPlayingState;
    utterance.onerror = clearPlayingState;
    window.speechSynthesis.speak(utterance);
  };

  if (q.audioFile) {
    const audio = new Audio(q.audioFile);
    audio.playbackRate = appSettings.voiceSpeed;
    audio.onended = clearPlayingState;
    audio.onerror = fallbackTTS;
    currentAudio = audio;

    audio.play().catch(fallbackTTS);
  } else {
    fallbackTTS();
  }
}

function submitAnswer() {
  if (selectedOption === null) return;

  const q = units[currentUnitIndex].questions[currentQuestionIndex];
  const isCorrect = q.type === "match"
    ? matchedPairIds.size === q.pairs.length
    : selectedOption === q.answer;

  document.getElementById("check-footer").classList.add("hidden");

  const drawer = document.getElementById("feedback-drawer");
  const statusEl = document.getElementById("drawer-status");
  const continueBtn = document.getElementById("continue-btn");
  const avatarBox = document.getElementById("char-avatar");

  if (q.type === "match") {
    document.getElementById("drawer-term").textContent = `${q.pairs.length} / ${q.pairs.length} Pairs Completed`;
    document.getElementById("drawer-tr").textContent = q.trMeaning;
  } else {
    document.getElementById("drawer-term").textContent = q.options[q.answer];
    document.getElementById("drawer-tr").textContent = q.trMeaning;
  }

  drawer.classList.remove("hidden", "correct-drawer", "wrong-drawer");

  if (isCorrect) {
    playSoundEffect("correct");
    if (q.type === "fill") {
      triggerCorrectCyanHalo([document.getElementById("blank-drop-slot")]);
    } else if (q.type !== "match") {
      const selectedBtn = document.querySelectorAll(".duo-option")[selectedOption];
      triggerCorrectCyanHalo([selectedBtn]);
    }

    correctAnswersInLesson++;
    xp += 10;

    avatarBox.className = "avatar-circle mascot-happy";
    avatarBox.innerHTML = getOwlMascotSVG("happy");
    document.getElementById("drawer-visual").innerHTML = getOwlMascotSVG("happy");

    drawer.classList.add("correct-drawer");
    statusEl.textContent = "Nicely done!";
    continueBtn.className = "duo-btn duo-btn-green";
  } else {
    playSoundEffect("wrong");
    const targetEl = q.type === "fill"
      ? document.getElementById("blank-drop-slot")
      : document.querySelectorAll(".duo-option")[selectedOption];
    triggerWrongGlitchFeedback([targetEl]);

    hearts = Math.max(0, hearts - 1);
    document.getElementById("lesson-hearts-count").textContent = hearts;

    let displayQuestion = `"${q.quote}"`;
    if (q.type === "visual") {
      displayQuestion = q.prompt || "Visual Hardware Question";
    } else if (q.type === "fill") {
      displayQuestion = `${q.beforeBlank} [ ____ ] ${q.afterBlank}`;
    } else if (q.type === "listen") {
      displayQuestion = `🔊 ${q.prompt || "Audio Identification Question"} (${q.speakText || q.options[q.answer]})`;
    }

    lessonMistakes.push({
      questionText: displayQuestion,
      userChoice: q.options[selectedOption],
      correctChoice: q.options[q.answer],
      explanation: q.why || q.trMeaning
    });

    avatarBox.className = "avatar-circle mascot-sad";
    avatarBox.innerHTML = getOwlMascotSVG("sad");
    document.getElementById("drawer-visual").innerHTML = getOwlMascotSVG("sad");

    drawer.classList.add("wrong-drawer");
    statusEl.textContent = "Correct solution:";
    continueBtn.className = "duo-btn duo-btn-red";
  }
}

function nextStep() {
  const unit = units[currentUnitIndex];
  currentQuestionIndex++;

  if (currentQuestionIndex < unit.questions.length) {
    loadLessonQuestion();
  } else {
    finishUnit();
  }
}

function finishUnit() {
  const unit = units[currentUnitIndex];
  unit.completed = true;

  const hasNext = currentUnitIndex + 1 < units.length;
  if (hasNext) {
    units[currentUnitIndex + 1].unlocked = true;
  }

  const lessonScreen = document.getElementById("lesson-screen");
  lessonScreen.classList.add("hidden");
  lessonScreen.classList.remove("reveal");
  document.getElementById("complete-screen").classList.remove("hidden");

  document.getElementById("complete-unit-title").textContent = `${unit.title} Complete!`;
  document.getElementById("unlock-notice").textContent = hasNext
    ? `✨ ${units[currentUnitIndex + 1].title} unlocked!`
    : "🏆 All sections mastered!";

  const earned = correctAnswersInLesson * 10;
  const accuracy = Math.round((correctAnswersInLesson / unit.questions.length) * 100);

  document.getElementById("earned-xp").textContent = `+${earned} XP`;
  document.getElementById("accuracy-stat").textContent = `${accuracy}%`;

  currentMistakeIndex = 0;
  renderMistakeStep();
}

function renderMistakeStep() {
  const reviewBox = document.getElementById("mistakes-review-box");
  const navControls = document.getElementById("complete-nav-controls");

  if (lessonMistakes.length === 0) {
    reviewBox.innerHTML = `<div class="perfect-banner">🌟 Kusursuz! Bu bölümde hiç yanlış yapmadın.</div>`;
    navControls.innerHTML = `<button class="duo-btn duo-btn-green" onclick="returnToPath()">CONTINUE</button>`;
    return;
  }

  const total = lessonMistakes.length;
  const m = lessonMistakes[currentMistakeIndex];

  reviewBox.innerHTML = `
    <div class="mistakes-top-bar">
      <span class="mistakes-header">Yanlış Analizi</span>
      <span class="mistake-step-pill">${currentMistakeIndex + 1} / ${total}</span>
    </div>
    <div class="mistake-card">
      <div class="mistake-q-title">${m.questionText}</div>
      <div class="mistake-badges">
        <span class="badge-wrong">✕ Senin Cevabın: ${m.userChoice}</span>
        <span class="badge-correct">✓ Doğrusu: ${m.correctChoice}</span>
      </div>
      <div class="mistake-reason">💡 <strong>Neden?</strong> ${m.explanation}</div>
    </div>
  `;

  const isLast = currentMistakeIndex === total - 1;
  let buttonsHTML = "";

  if (currentMistakeIndex > 0) {
    buttonsHTML += `<button class="duo-btn duo-btn-secondary" onclick="prevMistake()">← GERİ</button>`;
  }

  if (!isLast) {
    buttonsHTML += `<button class="duo-btn duo-btn-green" onclick="nextMistake()">İLERİ →</button>`;
  } else {
    buttonsHTML += `<button class="duo-btn duo-btn-green" onclick="returnToPath()">HARİTAYA DÖN</button>`;
  }

  navControls.innerHTML = buttonsHTML;
}

function nextMistake() {
  if (currentMistakeIndex < lessonMistakes.length - 1) {
    currentMistakeIndex++;
    renderMistakeStep();
  }
}

function prevMistake() {
  if (currentMistakeIndex > 0) {
    currentMistakeIndex--;
    renderMistakeStep();
  }
}

function returnToPath() {
  document.getElementById("complete-screen").classList.add("hidden");
  document.getElementById("main-app-screen").classList.remove("hidden");
  switchTab("game");

  const nextIdx = Math.min(currentUnitIndex + 1, units.length - 1);
  const targetSection = document.getElementById(`unit-section-${nextIdx}`);
  if (targetSection) {
    targetSection.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function exitLesson() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
  const lessonScreen = document.getElementById("lesson-screen");
  lessonScreen.classList.add("hidden");
  lessonScreen.classList.remove("reveal");
  document.getElementById("main-app-screen").classList.remove("hidden");
  switchTab("game");
}