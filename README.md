# E-Randevu Portalı

Ege Üniversitesi Tire Kutsan MYO Web Editörü dersi final projesi. Özel bir hastane klinik veya poliklinik için kullanıcıların poliklinik ve doktor arayabildiği, takvim üzerinden uygun saati seçip randevu oluşturabildiği ve aldığı randevuları profilinden takip edebildiği web uygulaması.

## Hazırlayanlar

- Ulaş Kuzgun (60250000070)
- Emre Kulakoğlu (60250000024)

## Kullanılan Teknolojiler

- **HTML5:** Semantik etiket yapısı ve tarayıcı tabanlı form doğrulamaları
- **CSS3 / Modern CSS Modülleri:** Flexbox, Grid, medya sorguları (responsive tasarım) ve geçiş efektleri
- **JavaScript:** Canlı arama/filtreleme, takvim ve saat seçimi etkileşimleri, form kontrolleri
- **localStorage:** Kullanıcılar, oturum, doktorlar ve randevular tarayıcıda örnek bir veritabanı gibi tutulur; kayıt ve giriş kontrolleri buradaki verilerle yapılır

## Proje Akışı ve Sayfalar

1. **Giriş ve Kayıt:** Kullanıcıların sisteme giriş yapabildiği veya yeni hesap oluşturabildiği ekranlar.
2. **Ana Sayfa:** Klinik tanıtımı, temel poliklinik bilgileri ve randevu alma ekranına hızlı yönlendirme.
3. **Birim ve Doktor Seçimi:** Hastane, poliklinik veya branş bazlı arama/filtreleme ve doktor kartlarının listelenmesi.
4. **Doktor Detay ve Randevu:** Seçilen doktorun profil sayfası, takvim üzerinden gün seçimi, dolu/boş saat butonları ve hasta iletişim formu.
5. **Randevu Özet Fişi:** İşlem tamamlandığında seçilen doktor, tarih, saat ve hasta bilgilerinin makbuz düzeninde gösterilmesi.
6. **Profilim / Randevularım:** Giriş yapan kullanıcının oluşturduğu randevuları görüntülemesi ve gerektiğinde iptal edebilmesi.

## Planlanan Arayüz Bileşenleri

Randevu oluşturma süreci tek bir karmaşık forma yığılmak yerine 4 adımlı bir ilerleme çubuğu üzerinden takip edilir:

1. Branş ve doktor seçimi
2. Tarih ve saat seçimi
3. Kimlik ve iletişim bilgileri
4. Onay ve özet fişi

- **Adım İlerleme Çubuğu:** Aktif adımı mavi/yeşil, tamamlanmamış adımları açık gri gösteren süreç göstergesi.
- **Hekim ve Branş Kartları:** Doktor fotoğrafı, unvanı ve poliklinik bilgisini içeren, üzerine gelindiğinde hafif gölge ve yükselme efekti veren, seçildiğinde kenarlık rengi değişen kartlar.
- **İnteraktif Tarih ve Saat Paneli:** Gün seçimi için takvim düzeni ve sabah/öğleden sonra şeklinde ayrılmış hap (pill) saat butonları. Dolu saatler gri ve pasif, boş saatler tıklanabilir olur.
- **Doğrulamalı İletişim Formu:** Ad-soyad, telefon, T.C. kimlik numarası ve e-posta alanlarında boş bırakılma ve format denetimi yapan form yapısı.
- **Randevu Özet Fişi:** Tüm adımlar bittiğinde randevu detaylarını bilet/makbuz formatında özetleyen onay kartı.

## Tasarım ve Kodlama Standartları

- **Mobil Uyumluluk:** Telefon, tablet ve masaüstü ekranlarda yatay taşma olmadan çalışan duyarlı (responsive) düzen.
- **Semantik HTML5:** `div` yığınları yerine `header`, `nav`, `main`, `section`, `footer` ve formlarda `fieldset`, `legend`, `label` kullanımı.
- **Renk Paleti ve Kontrast:** Sağlık sektörüne uygun koyu mavi/lacivert ana tonlar, ferah beyaz zemin ve yüksek kontrastlı koyu metinler.
- **Erişilebilirlik ve Performans:** Görsellerde açıklayıcı `alt` metinleri, klavye ile gezinme## Kurulum ve Çalıştırma

Proje yalnızca HTML, CSS ve JavaScript ile yazıldığı için sunucu kurulumu gerekmez:

1. Repoyu bilgisayarınıza klonlayın veya indirin.
2. `index.html` dosyasını tarayıcıda açın (isteğe bağlı olarak VS Code Live Server gibi bir eklentiyle de çalıştırılabilir).
3. Site ilk açıldığında kullanıcı adı `admin`, şifresi `admin` olan bir kullanıcı otomatik oluşturulur; bu bilgilerle giriş yapabilir veya yeni hesap oluşturabilirsiniz.

Veriler tarayıcının localStorage alanında tutulur. Tarayıcı verileri temizlenirse kayıtlar silinir ve site ilk açılıştaki haline döner.
