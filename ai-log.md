# Yapay Zekâ Kullanım Kaydı

Bu projede Claude Code kullanıldı. İlk üç kayıt 24 Aralık 2026, son ödev kaydı 30 Aralık 2026 tarihli çalışmaya aittir. Bu çalışmalarda eklenen kodun ve belgelerin ilk hâlini yapay zekâ yazdı.

## Soru 1

**AI'a sorduğum soru:**
Ders rehberini ve mevcut CodeLingo reposunu verip ödevin yapılmasını istedik.

**Verdiği cevap:**
Mevcut projede ders ve quiz bölümünün bulunduğunu; arama, filtreleme, sıralama, yönetim paneli, README içeriği ve `ai_log.md` dosyasının eksik olduğunu söyledi. Ses dosyalarının da repoda olmadığını, APK içinde bulunduğunu fark etti.

**Bu cevabı nasıl kullandım:**
Dosyalar `css` ve `js` klasörlerine ayrıldı, ders verisi `data.js` dosyasına taşındı ve ses dosyaları projeye eklendi.

## Soru 2

**AI'a sorduğum soru:**
Yönetim panelinden hangi içeriğin yönetileceği konusunda sunduğu seçeneklerden "Terim sözlüğü" seçildi.

**Verdiği cevap:**
Sözlük kayıtları için terim, Türkçe karşılık, açıklama, kategori, seviye ve örnek cümle alanlarını önerdi. Verileri localStorage ile saklayan kodu yazdı.

**Bu cevabı nasıl kullandım:**
Ana siteye arama, kategori filtresi ve sıralama içeren Sözlük sekmesi, projeye de ekleme, listeleme, düzenleme ve silme yapılabilen `admin.html` eklendi.

## Soru 3

**AI'a sorduğum soru:**
Tasarım seçeneklerinden mevcut CodeLingo görünümünün korunması seçildi.

**Verdiği cevap:**
Ana sitedeki renk ve yazı tipini kullanan, daha sade bir panel tasarımı hazırladı.

**Bu cevabı nasıl kullandım:**
Panel stilleri `css/admin.css` dosyasına eklendi.

## Son ödev: LingoBot yapay zekâ sohbeti

**Kullanılan yapay zekâ araçları:**
- Claude Code: özelliğin kodunu, testlerini ve belgelerini hazırlamak için kullanıldı.
- Google Gemini (Flash-Lite): sitedeki LingoBot'un yanıtlarını üretir. Netlify AI Gateway üzerinden çağrılır.

**Eklenen özellik:**
Ana siteye LingoBot sekmesi eklendi. Öğrenci bir bilişim terimini sorabilir, örnek cümle isteyebilir veya alıştırma yapabilir. LingoBot Türkçe açıklar, örnek cümleleri İngilizce verir ve sitedeki sözlük terimlerini kullanır.

Canlı site: https://arasvyn.github.io/codelingo/

**AI'a sorduğum soru:**
Son ödevin metnini verip projeye yapay zekâ özelliği eklenmesini istedik.

**Verdiği cevap:**
Sohbet botu, yanlış cevap açıklama ve alıştırma üretici seçeneklerini sundu. GitHub Pages'in API anahtarını tek başına gizleyemeyeceğini belirtip Netlify fonksiyonu kullanmayı önerdi.

**Bu cevabı nasıl kullandım:**
Sohbet botu ve Netlify seçildi. Arayüz `js/chat.js`, sunucu tarafı `netlify/functions/chat.mjs` dosyasına yazıldı. Mesaj uzunluğu ve dakikalık istek sayısı sınırlandı.

**Nasıl çalışıyor:**
1. Mesaj, sohbet geçmişi ve sözlük terimleriyle birlikte Google Apps Script köprüsüne gönderilir. Bazı internet bağlantıları `netlify.app` adreslerini açamadığı için köprü kullanıldı.
2. Köprü mesajı Netlify fonksiyonuna iletir. Fonksiyon mesajı kontrol eder ve LingoBot'un kurallarıyla birlikte Gemini'ye iletir.
3. Gelen yanıt sohbet ekranında gösterilir.
