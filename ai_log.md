# Yapay Zeka Etkileşim Günlüğü (AI Log) 🤖

## Hafta 1: Proje Fikrinin Bulunması ve Sınırların Çizilmesi
**Tarih:** 15.10.2026

* **Amaç:** 14 haftalık geliştirme sürecine uygun, dersin konseptiyle uyuşan ve localStorage kullanarak çözülebilecek orijinal bir problem/fikir bulmak.

* **AI'a Sorduğum:** "Sınıftaki herkesin yapacağı klasik örneklerden (hava durumu, hesap makinesi vb.) farklı, 14 hafta boyunca tıkanmadan geliştirilebilecek, bizi öne çıkaracak bir sorun konusu bulabilir miyiz?"
  
* **Benim Eylemim:** Sınıftaki diğer standart projelerden farklılaşmak ve sadece dersin teorik bir bilgisini pratik bir araca dönüştürmek mantıklı geldi. Bu öneriyi seçerek, projenin problem tanımını ve çözüm sınırlarını belgeleyen ilk teslim metnini hazırlattım.
  
* **Ne Öğrendim:** Bir projeye doğrudan kod yazarak başlamak yerine, problemi net bir şekilde tanımlamanın ve projenin sınırlarını baştan belirlemenin (sürdürülebilirlik açısından) ne kadar kritik olduğunu anladım.


**TARİH:** 05.10.2026


* **AI'a Sorduğum:** sitemizin arayüzünü oluşturmak için sana atmış olduğum prototipleri incelemeni istiyorum senden ve sonrasında bunları HTML CSS JAVASCRİPT ile bir adet arayüz oluştumanı istiyorum hatalara göz gezdir kodları  kemndim düzenleyeceğim sonrasında 
  
* **Verdiği Cevap:** index.html oluşturuldu ve ek olarak CSS JAVASCRİPT İle desteklendi bunlar lokal dosya üzerinden erişim sağlayarak düzenleyebilirsin.
  
* **Ne Öğrendim:** Bir projeye doğrudan kod yazarak başlamak yerine, problemi net bir şekilde tanımlamanın ve projenin sınırlarını baştan belirlemenin (sürdürülebilirlik açısından) ne kadar kritik olduğunu anladım.


---

## İsteğe Bağlı Listeleme (Listele / Gizle) Özelliğinin Eklenmesi ve Sağ Panel Optimizasyonu

**Tarih:** 11.12.2026

* **Amaç:** Projenin sağ bölümünde yer alan "Son Oluşturulanlar" geçmiş panelinin, sayfa ilk yüklendiğinde tüm verileri doğrudan ekrana basması yerine; ödev gereksinimlerine uygun olarak kullanıcının açıkça tetikleyeceği bir **"Listele"** butonu aracılığıyla `localStorage` üzerinden verileri çekip görüntülemesini sağlamak. Ayrıca liste açıkken aynı butonun **"Gizle"** işlevi görerek ekran kalabalığını önlemesini ve mevcut arama, sıralama, favori ekleme özellikleriyle çakışmadan çalışmasını hedefledim.
* **AI'a Sorduğum:** "Sitenin sağında listele yapmamız da gerekmiyor muydu ödevde? İstediğim sağ panelde bir listele butonu olsun, ona basınca kayıtları listelesin. Mevcut index.html ve app.js kodlarımı bozmadan bu özelliği nasıl entegre edebiliriz?"
* **Verdiği Cevap:** Öncelikle mevcut arayüzde sağ panelin zaten kayıtları gösterdiğini ancak sayfa açılışında otomatik çalıştığını analiz etti. İsteğim doğrultusunda `index.html` dosyasında "Son Oluşturulanlar" başlığının yanına esnek hizalama (`flex`) ile `listeleBtn` kimliğine sahip bir buton yerleştirdi ve geçmiş listesi alanına başlangıç uyarı metni ekledi. `app.js` tarafında ise sayfa yüklendiğinde çalışan `gecmisleriYukle()` çağrısını kaldırıp yerine `let listeAcik = false;` durum (state) değişkeni tanımladı. Butona tıklandığında durumu tersine çeviren (`!listeAcik`), buton metnini dinamik olarak "Listele" ve "Gizle" arasında değiştiren, arama kutusuna yazı yazıldığında listeyi otomatik aktif eden ve yeni bir prompt kaydedildiğinde yalnızca liste açıksa arayüzü güncelleyen mantığı oluşturdu.
* **Benim Eylemim:** Yapay zekânın ürettiği güncel HTML ve JavaScript kodlarını inceleyerek mevcut `style.css` sınıflarım ve DOM seçicilerimle uyumlu olduğunu doğruladım. Ardından `index.html` ve `app.js` dosyalarımı güncelleyerek tarayıcı üzerinde yerel testler gerçekleştirdim. Test sürecinde; sayfa yenilendiğinde geçmiş kayıtların gizli kaldığını, "Listele" butonuna bastığımda `localStorage`'daki kayıtların eksiksiz listelendiğini, arama ve filtreleme seçeneklerinin liste açıkken sorunsuz çalıştığını, yeni bir şablon oluşturduğumda kaydın arka planda eklendiğini ve "Gizle" butonuna bastığımda panelin başlangıç durumuna döndüğünü adım adım doğrulayıp değişiklikleri GitHub deposuna aktardım.
* **Ne Öğrendim:** Harici bir frontend kütüphanesi veya framework kullanmadan saf (Vanilla) JavaScript içerisinde `boolean` durum değişkenleri (`listeAcik`) tutarak arayüz bileşenlerinin görünürlük ve yaşam döngüsünü kontrol etmeyi öğrendim. Ayrıca mevcut çalışan bir kod tabanına yeni bir kullanıcı etkileşimi (toggle butonu) eklerken; arama, filtreleme ve veri kaydetme gibi yan fonksiyonların bu yeni durumla nasıl senkronize edilmesi gerektiğini kavradım.
* 

## 22 Aralık 2026 — Yönetim Paneli (Admin Panel / CRUD) Geliştirmesi

### Amaç
PromptArch web projesine, site içerisindeki prompt kayıtlarının merkezi olarak yönetilebildiği bir yönetim paneli (`admin.html`) eklenmesi ve tüm CRUD (Create, Read, Update, Delete) işlemlerinin `localStorage` üzerinden ana site ile senkronize şekilde çalışması.

### Yapılan İşlemler
1. **Admin Panel Arayüzü (`admin.html`):**
   - Projenin mevcut koyu tema renk paleti (`#07080d`, `#0f111a`) korunarak sol dikey navigasyon menüsüne sahip yeni bir yönetim paneli oluşturuldu.
   - Dashboard sekmesine toplam kayıt sayısı, favori sayısı ve farklı kategori sayısını dinamik olarak hesaplayan istatistik kartları ile son 5 kaydı listeleyen özet tablo eklendi.
   - Sol menüye ana siteye (`index.html`) dönüş butonu eklendi.

2. **CRUD İşlemleri ve Veri Kalıcılığı:**
   - **Ekleme (Create):** Başlık, kategori, bağlam, amaç, sınırlar, beklenen çıktı ve favori alanlarını içeren, zorunlu alan doğrulamalı form oluşturuldu.
   - **Listeleme (Read):** Benzersiz ID değerine sahip kayıtlar tablo içerisinde listelendi; anlık arama çubuğu ile ID, başlık, kategori ve içerik bazlı filtreleme eklendi.
   - **Güncelleme (Update):** "Düzenle" butonuna tıklandığında mevcut kaydın forma aktarılması ve güncellenmesi sağlandı.
   - **Silme (Delete):** Her satıra onay pencereli (`confirm()`) silme işlemi eklendi.
   - Tüm işlemler ana site ile ortak kullanılan `promptGecmisiV2` `localStorage` anahtarı üzerinden yürütülerek sayfa yenilemelerinde veri kalıcılığı ve çift yönlü senkronizasyon sağlandı.

3. **Ana Site Bağlantısı (`index.html`):**
   - Ana sitenin sol menüsüne (`<aside class="sidebar">`) yönetim paneline yönlendiren `⚙️ Yönetim Paneli` butonu eklendi.

### Karşılaşılan Hata ve Çözümü
- **Sorun:** Ana siteden daha önce eklenmiş olan sayısal ID'ye sahip kayıtlarda (`1797966809407` gibi) yönetim panelindeki "Düzenle" butonu çalışmıyor, "Sil" butonu ise onay almasına rağmen kaydı listeden silmiyordu.
- **Neden:** JavaScript'te sayısal ID (`number`) ile butonlardan gelen metin ID (`string`) değerlerinin katı eşitlik (`===` / `!==`) ile karşılaştırılması nedeniyle eşleşme sağlanamıyordu.
- **Çözüm:** `admin.html` içerisindeki `editRecord`, `deleteRecord` ve güncelleme (`findIndex`) işlemlerinde tüm ID karşılaştırmaları `String(...)` ile tip dönüşümü yapılarak düzeltildi.

### Git / GitHub Süreci
- Değişiklikler (`admin.html`, `index.html`, `app.js`, `PromptArch.md`) commit edilerek `feature/sablon-etkilesim` dalına push edildi (`461bcff`).
  
