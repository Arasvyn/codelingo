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

/* ------------------------------------------------------------------
   TERİM SÖZLÜĞÜ
   Ana site (app.js) ve yönetim paneli (admin.js) aynı veriyi kullanır.
   Kayıtlar tarayıcının localStorage alanında saklanır.
------------------------------------------------------------------- */

const TERM_CATEGORIES = [
  "Donanım",
  "Yazılım",
  "İnternet ve Güvenlik",
  "Ağ ve Bulut",
  "Programlama ve Veritabanı"
];

const TERM_LEVELS = ["Başlangıç", "Orta", "İleri"];

const defaultTerms = [
  { id: 1, term: "Optical Mouse", meaning: "Optik fare", description: "Hareketi dönen bir top yerine ışık sensörüyle algılayan fare.", category: "Donanım", level: "Başlangıç", example: "An optical mouse uses light to detect movement." },
  { id: 2, term: "RAM Module", meaning: "RAM belleği", description: "Çalışan programların verisini geçici olarak tutan, ana karta takılan bellek.", category: "Donanım", level: "Başlangıç", example: "Adding a RAM module can make your computer faster." },
  { id: 3, term: "Surge Protector", meaning: "Akım koruyucu", description: "Cihazları ani voltaj yükselmelerine karşı koruyan priz.", category: "Donanım", level: "Orta", example: "Plug your computer into a surge protector." },
  { id: 4, term: "Flatbed Scanner", meaning: "Düz yataklı tarayıcı", description: "Basılı bir sayfayı dijital dosyaya çeviren cihaz.", category: "Donanım", level: "Orta", example: "Place the page face down on the flatbed scanner." },
  { id: 5, term: "Mechanical Keyboard", meaning: "Mekanik klavye", description: "Her tuşunun altında ayrı bir fiziksel anahtar bulunan klavye.", category: "Donanım", level: "Başlangıç", example: "A mechanical keyboard has a separate switch under each key." },
  { id: 6, term: "Recycle Bin", meaning: "Geri dönüşüm kutusu", description: "Silinen dosyaları, kutu boşaltılana kadar saklayan sistem klasörü.", category: "Yazılım", level: "Başlangıç", example: "You can restore the file from the Recycle Bin." },
  { id: 7, term: "Compiler", meaning: "Derleyici", description: "Kaynak kodu makine diline çeviren program.", category: "Yazılım", level: "Orta", example: "The compiler reported two errors in my code." },
  { id: 8, term: "Device Driver", meaning: "Aygıt sürücüsü", description: "Donanım ile işletim sisteminin haberleşmesini sağlayan yazılım.", category: "Yazılım", level: "Orta", example: "Update the device driver if the printer does not work." },
  { id: 9, term: "Compress", meaning: "Sıkıştırmak", description: "Bir dosyanın boyutunu küçültmek.", category: "Yazılım", level: "Başlangıç", example: "Compress the folder before you email it." },
  { id: 10, term: "Shortcut", meaning: "Kısayol", description: "Bir programı ya da dosyayı hızlıca açmaya yarayan simge.", category: "Yazılım", level: "Başlangıç", example: "Double-click the shortcut on the desktop." },
  { id: 11, term: "Firewall", meaning: "Güvenlik duvarı", description: "Ağa gelen yetkisiz trafiği engelleyen güvenlik sistemi.", category: "İnternet ve Güvenlik", level: "Orta", example: "The firewall blocked an unauthorised connection." },
  { id: 12, term: "Cookies", meaning: "Çerezler", description: "Sitelerin oturum ve tercih bilgilerini tarayıcıda sakladığı küçük dosyalar.", category: "İnternet ve Güvenlik", level: "Başlangıç", example: "This website uses cookies to remember your settings." },
  { id: 13, term: "Phishing", meaning: "Oltalama saldırısı", description: "Sahte mesaj veya sitelerle kişisel bilgileri ele geçirme yöntemi.", category: "İnternet ve Güvenlik", level: "Orta", example: "That email from the bank was a phishing attempt." },
  { id: 14, term: "Keystroke Logger", meaning: "Tuş kaydedici", description: "Klavyede basılan tuşları gizlice kaydeden zararlı yazılım.", category: "İnternet ve Güvenlik", level: "İleri", example: "A keystroke logger can steal your passwords." },
  { id: 15, term: "Web Browser", meaning: "Web tarayıcısı", description: "Web sayfalarını açıp görüntülemeye yarayan program.", category: "İnternet ve Güvenlik", level: "Başlangıç", example: "Open the page in a different web browser." },
  { id: 16, term: "DNS", meaning: "Alan adı sistemi", description: "Alan adlarını IP adreslerine çeviren servis.", category: "Ağ ve Bulut", level: "Orta", example: "DNS translates domain names into IP addresses." },
  { id: 17, term: "VPN", meaning: "Sanal özel ağ", description: "İnternet üzerinde şifreli bir bağlantı tüneli kuran sistem.", category: "Ağ ve Bulut", level: "Orta", example: "Connect to the company network through a VPN." },
  { id: 18, term: "Latency", meaning: "Gecikme", description: "Verinin gidip gelmesi sırasında geçen süre.", category: "Ağ ve Bulut", level: "İleri", example: "High latency makes online games hard to play." },
  { id: 19, term: "Load Balancer", meaning: "Yük dengeleyici", description: "Gelen istekleri birden fazla sunucuya dağıtan bileşen.", category: "Ağ ve Bulut", level: "İleri", example: "The load balancer sends requests to three servers." },
  { id: 20, term: "Subnet Mask", meaning: "Alt ağ maskesi", description: "Bir IP adresinin ağ ve cihaz bölümlerini ayıran değer.", category: "Ağ ve Bulut", level: "İleri", example: "Enter the IP address and the subnet mask." },
  { id: 21, term: "Primary Key", meaning: "Birincil anahtar", description: "Tablodaki her satırı benzersiz tanımlayan ve boş olamayan alan.", category: "Programlama ve Veritabanı", level: "Orta", example: "Every table should have a primary key." },
  { id: 22, term: "Foreign Key", meaning: "Yabancı anahtar", description: "Başka bir tablodaki birincil anahtara referans veren alan.", category: "Programlama ve Veritabanı", level: "İleri", example: "The foreign key links orders to customers." },
  { id: 23, term: "API Endpoint", meaning: "API uç noktası", description: "Bir servisin istek kabul ettiği adres.", category: "Programlama ve Veritabanı", level: "İleri", example: "Send a request to this API endpoint." },
  { id: 24, term: "Repository", meaning: "Kod deposu", description: "Kaynak kodun ve değişiklik geçmişinin saklandığı yer.", category: "Programlama ve Veritabanı", level: "Orta", example: "Clone the repository to your computer." },
  { id: 25, term: "Debugger", meaning: "Hata ayıklayıcı", description: "Kodu adım adım çalıştırarak hatayı bulmaya yarayan araç.", category: "Programlama ve Veritabanı", level: "Orta", example: "Use the debugger to stop at this line." }
];

const TERMS_STORAGE_KEY = "codelingo.terms";

// Kayıtlı veriyi okur. Kayıt yoksa veya bozuksa başlangıç terimlerini döndürür.
// nextId ayrıca saklanır; böylece silinen bir kaydın ID'si tekrar kullanılmaz.
function loadTermStore() {
  try {
    const saved = JSON.parse(localStorage.getItem(TERMS_STORAGE_KEY));
    if (saved && Array.isArray(saved.terms) && Number.isInteger(saved.nextId)) {
      return saved;
    }
  } catch (e) {
    console.warn("Kayıtlı terimler okunamadı, başlangıç terimleri kullanılıyor.", e);
  }
  return {
    nextId: defaultTerms.length + 1,
    terms: defaultTerms.map((t) => ({ ...t }))
  };
}

// Kayıt başarılıysa true, tarayıcı izin vermezse false döndürür.
function saveTermStore(store) {
  try {
    localStorage.setItem(TERMS_STORAGE_KEY, JSON.stringify(store));
    return true;
  } catch (e) {
    console.error("Terimler kaydedilemedi.", e);
    return false;
  }
}

// "Güvenlik", "guvenlik" ve "GÜVENLİK" aramada aynı sonucu versin diye metni sadeleştirir.
function normalizeText(text) {
  return String(text)
    .toLocaleLowerCase("tr")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i");
}

function searchTerms(terms, query) {
  const q = normalizeText(query.trim());
  if (!q) return terms;
  return terms.filter((t) =>
    normalizeText(`${t.term} ${t.meaning} ${t.description}`).includes(q)
  );
}
