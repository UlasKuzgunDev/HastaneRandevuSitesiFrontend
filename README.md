# Klinik Randevu Portalı

Web Editörü dersi final projesi. Özel bir klinik veya poliklinik için randevu alma arayüzü yapıyoruz. Kullanıcı branş ve doktor seçiyor, tarih ve saat belirliyor, bilgilerini giriyor ve sonunda randevu özetini görüyor.

Ulaş Kuzgun (60250000070) - Emre Kulakoğlu (60250000024)
Ege Üniversitesi Tire Kutsan MYO

## İncelediğimiz siteler

Tasarıma başlamadan önce Ege Üniversitesi Hastanesi e-randevu sistemine ve Acıbadem online randevu sayfasına baktık.

Ege Üniversitesi'nin sisteminde T.C. kimlik numarasıyla giriş yapıp poliklinik ve öğretim üyesi randevularını listelemek mümkün. Sayfa mobil cihazlara uyumlu değil, telefondan girildiğinde ekran taşıyor ve form doldurmak için yakınlaştırmak gerekiyor. Poliklinik ve hekimler için arama kutusu veya kategori yok, liste düz ve uzun. Branş ya da hekim seçildiğinde sayfanın tamamı yeniden yükleniyor, bağlantı koparsa seçimler sıfırlanıyor. Kurallar, uyarılar ve giriş alanları tek sayfada ve hangi adımda olunduğunu gösteren bir gösterge yok. Kırmızı ve pembe zeminli duyurulardaki yazıların kontrastı düşük. Kodda semantik HTML5 etiketleri yerine eski tarz biçimlendirmeler kullanılmış.

Acıbadem'de hekimler fotoğraf ve unvanlarıyla kartlar halinde listeleniyor, saatler buton olarak seçiliyor ve randevu adım adım ilerliyor. Önceki adıma dönüldüğünde bazı form bilgileri silinebiliyor. Açık mavi zemin üzerindeki beyaz yazılar gibi bazı yerlerde kontrast yetersiz.

Kendi tasarımımızda Acıbadem'deki adım adım yapıyı ve kart kullanımını temel aldık, iki sitede gördüğümüz eksikleri de gidermeye çalıştık.

## Planlanan arayüz

Sayfanın üst kısmında 4 adımdan oluşan bir ilerleme çubuğu olacak:

1. Branş ve doktor seçimi
2. Tarih ve saat seçimi
3. Kimlik ve iletişim bilgileri
4. Onay ve özet fişi

Aktif adım mavi veya yeşil, tamamlanmamış adımlar açık gri gösterilecek.

Branşlar ikonlarla, doktorlar fotoğraf, unvan ve poliklinik adının yer aldığı kartlarla listelenecek. Seçilen kartın kenarlık rengi değişecek. Kartların üzerine gelindiğinde hafif bir gölge ve yukarı kayma efekti olacak.

Tarih seçimi için takvim görünümü kullanılacak. Saatler sabah ve öğleden sonra olarak ayrılıp buton şeklinde listelenecek. Dolu saatler gri ve pasif olacak.

İletişim formunda ad-soyad, telefon, T.C. kimlik numarası ve e-posta alanları bulunacak. Alanlar HTML5 doğrulaması ile boş bırakılma ve format hatalarına karşı kontrol edilecek.

Son adımda doktor, tarih, saat ve hasta bilgileri makbuz görünümünde bir kartta gösterilecek.

## Tasarımda dikkat edilecekler

- Mobil, tablet ve masaüstü uyumluluğu
- Sayfaların 2-3 saniye içinde açılması, görsellerin optimize edilmesi
- İstenen bilgiye en fazla 2-3 tıklamada ulaşılması
- Semantik etiketlerin kullanımı (`header`, `nav`, `main`, `footer`, formlarda `fieldset`, `legend`, `label`)
- Görsellerde `alt` metni ve klavye ile gezinme desteği
- Okunabilir yazı tipleri ve yeterli renk kontrastı
- Chrome, Firefox, Safari ve Edge'de tutarlı görünüm
- Her sayfa için başlık ve açıklama, sade URL yapısı
- HTTPS

Renk paletinde koyu mavi, beyaz zemin ve koyu renk metin kullanılacak.

## Ekran görüntüleri

Ege Üniversitesi Hastanesi, masaüstü bölüm ve hekim listesi:

<img src="docs/images/ege-masaustu-1.png" alt="Ege Üniversitesi Hastanesi bölüm listesi" width="800">
<img src="docs/images/ege-masaustu-2.png" alt="Ege Üniversitesi Hastanesi hekim listesi" width="800">

Ege Üniversitesi Hastanesi, mobil liste görünümü:

<img src="docs/images/ege-mobil-1.jpeg" alt="Ege Üniversitesi Hastanesi mobil görünüm" width="300"> <img src="docs/images/ege-mobil-2.jpeg" alt="Ege Üniversitesi Hastanesi mobil görünüm" width="300">

Acıbadem, hekim kartları ve saat seçimi:

<img src="docs/images/acibadem-1.png" alt="Acıbadem hekim kartları" width="800">
<img src="docs/images/acibadem-2.png" alt="Acıbadem saat seçim paneli" width="800">