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
