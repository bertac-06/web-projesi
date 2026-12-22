// DOM Elemanları
const olusturBtn = document.getElementById('olusturBtn');
const temizleBtn = document.getElementById('temizleBtn');
const listeleBtn = document.getElementById('listeleBtn');
const gecmisListe = document.getElementById('gecmisListe');
const aramaInput = document.getElementById('aramaInput');
const siralamaSelect = document.getElementById('siralamaSelect');
const filtreSelect = document.getElementById('filtreSelect');

// Liste Görünürlük Durumu
let listeAcik = false;

// Menü Elemanları
const navAnaSayfa = document.getElementById('navAnaSayfa');
const navSablonlar = document.getElementById('navSablonlar');
const navAyarlar = document.getElementById('navAyarlar');
const anaSayfaAlani = document.getElementById('anaSayfaAlani');
const sablonlarAlani = document.getElementById('sablonlarAlani');
const sablonListesi = document.getElementById('sablonListesi');

// Hazır Şablon Verileri
const hazirSablonlar = [
    {
        baslik: "Web Uygulaması MVP",
        aciklama: "Frontend odaklı hızlı prototip geliştirmek için yapılandırılmış prompt.",
        baglam: "Bilgisayar programcılığı öğrencisiyim, modern bir web arayüzü geliştiriyorum.",
        amac: "Kullanıcı dostu bir görev takip uygulaması geliştirmek istiyorum.",
        sinirlar: "Backend kullanılmayacak, veriler sadece LocalStorage üzerinde tutulacak.",
        cikti: "Adım adım klasör yapısını ve temel MVP özelliklerini listele."
    },
    {
        baslik: "Kod Hata Ayıklama (Debug)",
        aciklama: "Hatalı çalışan kod bloklarını analiz ettirmek ve çözüm bulmak için.",
        baglam: "JavaScript ve DOM manipülasyonu kullanarak bir proje geliştiriyorum.",
        amac: "Koddaki mantık ve sözdizimi hatalarını tespit edip düzeltmek.",
        sinirlar: "Harici kütüphane ekleme, sadece saf (Vanilla) JavaScript kullan.",
        cikti: "Hatanın nedenini kısaca açıkla ve düzeltilmiş tam kodu paylaş."
    },
    {
        baslik: "Veritabanı Tasarımı",
        aciklama: "MySQL tabloları ve ilişkilerini oluşturmak için hazır kalıp.",
        baglam: "Masaüstü otomasyon projesi için ilişkisel veritabanı tasarlıyorum.",
        amac: "Öğrenci, ders ve not bilgilerini tutacak normalize edilmiş tablolar kurmak.",
        sinirlar: "MySQL sözdizimine uygun olmalı ve Foreign Key ilişkileri tanımlanmalı.",
        cikti: "CREATE TABLE SQL sorgularını ve örnek INSERT verilerini oluştur."
    },
    {
        baslik: "Ders Özeti ve Sınav Hazırlık",
        aciklama: "Teknik konuları sınava yönelik özetlemek için ideal şablon.",
        baglam: "Üniversite sınavlarına hazırlanan bir yazılım öğrencisiyim.",
        amac: "Nesne Yönelik Programlama (OOP) temel kavramlarını hızlıca tekrar etmek.",
        sinirlar: "Çok uzun akademik tanımlar yerine kısa ve akılda kalıcı örnekler ver.",
        cikti: "Madde madde özet çıkar ve 3 adet örnek sınav sorusu hazırla."
    }
];

// Bildirim Gösterme Fonksiyonu
function bildirimGoster(mesaj) {
    const toast = document.getElementById('toast');
    toast.innerText = mesaj;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// Sayfa Yüklenince (Otomatik listeleme kaldırıldı, sadece şablonlar yüklenir)
document.addEventListener('DOMContentLoaded', () => {
    sablonlariOlustur();
});

// Listele / Gizle Butonu
listeleBtn.addEventListener('click', () => {
    listeAcik = !listeAcik;
    if (listeAcik) {
        listeleBtn.innerText = 'Gizle';
        gecmisleriYukle();
        bildirimGoster("Kayıtlar listelendi.");
    } else {
        listeleBtn.innerText = 'Listele';
        gecmisListe.innerHTML = '<p class="empty-text">Kayıtları görüntülemek için "Listele" butonuna basın.</p>';
    }
});

// Arama, Sıralama ve Filtreleme Dinleyicileri
aramaInput.addEventListener('input', () => {
    if (!listeAcik) {
        listeAcik = true;
        listeleBtn.innerText = 'Gizle';
    }
    gecmisleriYukle();
});
siralamaSelect.addEventListener('change', () => {
    if (listeAcik) gecmisleriYukle();
});
filtreSelect.addEventListener('change', () => {
    if (listeAcik) gecmisleriYukle();
});

// Menü Geçişleri
navAnaSayfa.addEventListener('click', () => {
    navAnaSayfa.classList.add('active');
    navSablonlar.classList.remove('active');
    anaSayfaAlani.style.display = 'block';
    sablonlarAlani.style.display = 'none';
});

navSablonlar.addEventListener('click', () => {
    navSablonlar.classList.add('active');
    navAnaSayfa.classList.remove('active');
    anaSayfaAlani.style.display = 'none';
    sablonlarAlani.style.display = 'block';
});

navAyarlar.addEventListener('click', () => {
    if (confirm("Tüm geçmiş kayıtlarını temizlemek ister misiniz?")) {
        localStorage.removeItem('promptGecmisiV2');
        if (listeAcik) gecmisleriYukle();
        bildirimGoster("Tüm geçmiş temizlendi!");
    }
});

// Formu Temizle Butonu
temizleBtn.addEventListener('click', () => {
    document.getElementById('baglam').value = '';
    document.getElementById('amac').value = '';
    document.getElementById('sinirlar').value = '';
    document.getElementById('cikti').value = '';
    bildirimGoster("Form alanları temizlendi.");
});

// Prompt Oluştur ve Kopyala
olusturBtn.addEventListener('click', () => {
    const baglam = document.getElementById('baglam').value.trim();
    const amac = document.getElementById('amac').value.trim();
    const sinirlar = document.getElementById('sinirlar').value.trim();
    const cikti = document.getElementById('cikti').value.trim();

    if (!baglam || !amac) {
        bildirimGoster("Lütfen en az Bağlam ve Amaç alanlarını doldurun!");
        return;
    }

    const olusturulanPrompt = `Bağlam: ${baglam}\nAmaç: ${amac}\nSınırlar: ${sinirlar}\nBeklenen Çıktı: ${cikti}`;

    navigator.clipboard.writeText(olusturulanPrompt).then(() => {
        bildirimGoster("Prompt oluşturuldu ve panoya kopyalandı!");
        promptuKaydet(olusturulanPrompt, amac);

        document.getElementById('baglam').value = '';
        document.getElementById('amac').value = '';
        document.getElementById('sinirlar').value = '';
        document.getElementById('cikti').value = '';
    }).catch(() => {
        bildirimGoster("Kopyalama sırasında bir hata oluştu.");
    });
});

// LocalStorage Kayıt
function promptuKaydet(metin, baslik) {
    let gecmis = JSON.parse(localStorage.getItem('promptGecmisiV2')) || [];

    const yeniKayit = {
        id: Date.now(),
        baslik: baslik,
        metin: metin,
        favori: false,
        tarih: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
    };

    gecmis.unshift(yeniKayit);
    localStorage.setItem('promptGecmisiV2', JSON.stringify(gecmis));

    // Yeni kayıt eklendiğinde liste açıksa günceller, kapalıysa kullanıcı Listele'ye basınca görür
    if (listeAcik) {
        gecmisleriYukle();
    }
}

// Geçmişi Arama, Sıralama ve Filtreleme ile Ekrana Yazdırma
function gecmisleriYukle() {
    let gecmis = JSON.parse(localStorage.getItem('promptGecmisiV2')) || [];
    const aranan = aramaInput.value.toLowerCase().trim();
    const siralama = siralamaSelect.value;
    const filtre = filtreSelect.value;

    // 1. Arama Filtresi
    if (aranan) {
        gecmis = gecmis.filter(item => item.metin.toLowerCase().includes(aranan));
    }

    // 2. Favori Filtresi
    if (filtre === 'favori') {
        gecmis = gecmis.filter(item => item.favori === true);
    }

    // 3. Sıralama (En Yeni / En Eski)
    if (siralama === 'eski') {
        gecmis = [...gecmis].reverse();
    }

    if (gecmis.length === 0) {
        gecmisListe.innerHTML = '<p class="empty-text">Eşleşen veya kaydedilmiş prompt bulunamadı.</p>';
        return;
    }

    gecmisListe.innerHTML = '';

    gecmis.forEach((item) => {
        const kart = document.createElement('div');
        kart.className = 'history-card';

        kart.innerHTML = `
            <div class="history-card-text" title="Kopyalamak için tıkla">
                <strong>${item.baslik.substring(0, 30)}</strong><br>
                <span>${item.metin.substring(0, 55)}...</span>
            </div>
            <div class="history-card-footer">
                <span class="history-date">${item.tarih}</span>
                <div class="card-actions">
                    <button class="icon-btn fav-btn ${item.favori ? 'fav-active' : ''}" title="Favorilere Ekle">★</button>
                    <button class="icon-btn copy-btn" title="Kopyala">Kopyala</button>
                    <button class="icon-btn del-btn" title="Sil">Sil</button>
                </div>
            </div>
        `;

        // Metne veya Kopyala butonuna tıklayınca kopyala
        const kopyalaIslevi = () => {
            navigator.clipboard.writeText(item.metin);
            bildirimGoster("Prompt tekrar kopyalandı!");
        };
        kart.querySelector('.history-card-text').addEventListener('click', kopyalaIslevi);
        kart.querySelector('.copy-btn').addEventListener('click', kopyalaIslevi);

        // Favori Butonu
        kart.querySelector('.fav-btn').addEventListener('click', () => {
            favoriDegistir(item.id);
        });

        // Sil Butonu
        kart.querySelector('.del-btn').addEventListener('click', () => {
            kayitSil(item.id);
        });

        gecmisListe.appendChild(kart);
    });
}

// Favori Durumu Değiştirme
function favoriDegistir(id) {
    let gecmis = JSON.parse(localStorage.getItem('promptGecmisiV2')) || [];
    gecmis = gecmis.map(item => {
        if (item.id === id) item.favori = !item.favori;
        return item;
    });
    localStorage.setItem('promptGecmisiV2', JSON.stringify(gecmis));
    gecmisleriYukle();
}

// Kayıt Silme
function kayitSil(id) {
    let gecmis = JSON.parse(localStorage.getItem('promptGecmisiV2')) || [];
    gecmis = gecmis.filter(item => item.id !== id);
    localStorage.setItem('promptGecmisiV2', JSON.stringify(gecmis));
    gecmisleriYukle();
    bildirimGoster("Kayıt silindi.");
}

// Hazır Şablonları Ekrana Basma
function sablonlariOlustur() {
    sablonListesi.innerHTML = '';
    hazirSablonlar.forEach(sablon => {
        const kart = document.createElement('div');
        kart.className = 'template-card';
        kart.innerHTML = `
            <h4>${sablon.baslik}</h4>
            <p>${sablon.aciklama}</p>
        `;
        kart.addEventListener('click', () => {
            document.getElementById('baglam').value = sablon.baglam;
            document.getElementById('amac').value = sablon.amac;
            document.getElementById('sinirlar').value = sablon.sinirlar;
            document.getElementById('cikti').value = sablon.cikti;

            navAnaSayfa.click();
            bildirimGoster(`"${sablon.baslik}" şablonu forma aktarıldı!`);
        });
        sablonListesi.appendChild(kart);
    });
}