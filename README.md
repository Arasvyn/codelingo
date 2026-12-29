# CodeLingo

Bilişim İngilizcesini kısa dersler, bir terim sözlüğü ve LingoBot adlı yapay zekâ asistanıyla öğreten web uygulaması.

**Canlı site:** https://arasvyn.github.io/codelingo/

![LingoBot sohbet ekranı](ekran-goruntuleri/lingobot.png)

## Amaç

Bilişim öğrencilerinin derslerde, yazılımlarda ve belgelerde karşılaştığı İngilizce terimleri öğrenmesini kolaylaştırmak.

## Problem

Genel İngilizce uygulamaları *firewall*, *compiler* veya *primary key* gibi mesleki terimlere çok az yer verir. Terimleri listeden ezberlemek ise sıkıcıdır ve çabuk unutulur.

## Çözüm

CodeLingo terimleri ünitelere böler; dinleme, eşleştirme, boşluk doldurma ve görsel sorularıyla öğretir. Sözlük bölümünde terimler aranabilir, yönetim panelinden de sözlüğün içeriği güncellenebilir.

## Kullanılan teknolojiler

- HTML, CSS ve JavaScript (kütüphane kullanılmadı)
- localStorage (sözlük kayıtları)
- Web Audio ve Web Speech API (ses efektleri ve seslendirme)
- Netlify Functions ve Netlify AI Gateway (LingoBot, Google Gemini modeli)
- Google Apps Script (GitHub Pages ile Netlify fonksiyonu arasındaki köprü)
- Git, GitHub ve GitHub Pages

## Özellikler

**Ana site**
- 5 ünite, 25 soru; XP ve can sistemi, yanlış analizi
- Sözlükte terim, Türkçe karşılık ve açıklamaya göre arama
- Kategoriye göre filtreleme
- Varsayılan, A-Z ve Z-A sıralama

**LingoBot (yapay zekâ sohbeti)**
- Bilişim terimlerini Türkçe açıklar, İngilizce örnek cümle verir ve alıştırma sorusu sorar
- Sitedeki sözlükte bulunan terimleri bilir; panelden eklenen terimler de buna dahildir
- API anahtarı tarayıcıya gönderilmez, model sunucudaki fonksiyondan çağrılır

**Yönetim paneli**
- İstatistikler, son eklenen terimler ve kategori dağılımı
- Terim ekleme, listeleme, arama, düzenleme ve silme
- Zorunlu alan ve tekrar eden terim kontrolü, silmeden önce onay
- Değişikliklerin ana sitedeki sözlüğe yansıması

## Çalıştırma

1. Projeyi indir: `git clone https://github.com/Arasvyn/codelingo.git`
2. Klasörü Visual Studio Code ile aç.
3. `index.html` dosyasına sağ tıkla ve **Open with Live Server** seçeneğine bas.
4. Yönetim paneline açılış ekranındaki **Yönetim paneli** bağlantısından veya Settings sekmesinden gir.

LingoBot, Live Server ile çalışmaz; çünkü sunucu fonksiyonuna ihtiyaç duyar. Yayınlanan sitede kullanılabilir.

Ana site ve panel aynı Live Server adresinden açılmalıdır. Kayıtlar tarayıcıda saklandığı için başka tarayıcı veya cihazlarda görünmez. Panelde giriş ekranı yoktur; proje ders amaçlıdır.

## Dosya yapısı

```
codelingo/
  index.html        Ana site
  admin.html        Yönetim paneli
  css/style.css     Ana site stilleri
  css/admin.css     Panel stilleri
  js/data.js        Ders ve sözlük verisi, kayıt fonksiyonları
  js/app.js         Ana site kodu
  js/admin.js       Panel kodu
  js/chat.js        LingoBot arayüzü
  netlify/functions/chat.mjs  LingoBot sunucu fonksiyonu
  apps-script/Code.gs  LingoBot'un Google Apps Script köprüsü
  netlify.toml      Netlify yayın ayarları
  sesler/           Ders ses dosyaları
  ekran-goruntuleri/  LingoBot ekran görüntüsü
  CodeLingo.apk     Android sürümü (sözlük, LingoBot ve panel içermez)
  ai-log.md         Yapay zekâ kullanım kaydı
```
