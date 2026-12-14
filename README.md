# E-Randevu Portalı

Ege Üniversitesi Tire Kutsan MYO, Web Editörü dersi final projesi.

Bir klinik için hazırladığımız randevu sitesi. Kullanıcı poliklinik ya da doktor arayıp takvimden boş bir saat seçerek randevu alabiliyor, aldığı randevuları da profil sayfasından görüp iptal edebiliyor.

## Hazırlayanlar

- Ulaş Kuzgun (60250000070)
- Emre Kulakoğlu (60250000024)

## Sayfalar

- `index.html` - ana sayfa, poliklinikler ve duyurular
- `girisyap.html`, `kaydol.html` - giriş ve kayıt
- `doktorlar.html` - şube, poliklinik ve isme göre doktor arama
- `doktor-detay.html` - doktor bilgileri, gün/saat seçimi ve hasta bilgileri formu
- `ozet.html` - randevu alındıktan sonra gösterilen özet fişi
- `profil.html` - kullanıcının randevuları, iptal ve çıkış

Randevu alma 4 adımda ilerliyor (branş ve doktor, tarih ve saat, kimlik ve iletişim, onay). Sayfaların üstündeki adım çubuğu hangi aşamada olunduğunu gösteriyor. Dolu ya da geçmiş saatler seçilemiyor, aynı doktora aynı saatte ikinci randevu alınamıyor.

## Kullandıklarımız

HTML, CSS ve JavaScript. Sunucu ya da veritabanı yok; kullanıcılar, oturum, doktorlar ve randevular tarayıcının localStorage alanında JSON olarak tutuluyor. Sayfalar telefonda da düzgün görünsün diye medya sorguları kullandık.

## Çalıştırma

Kurulum gerekmiyor, `index.html` dosyasını tarayıcıda açmak yeterli (VS Code Live Server ile de açılabilir).

Site ilk açıldığında kullanıcı adı `admin`, şifresi `admin` olan bir hesap oluşturuluyor. Bununla giriş yapılabilir ya da yeni hesap açılabilir.

Tarayıcı verileri temizlenirse kayıtlar ve randevular da silinir.
