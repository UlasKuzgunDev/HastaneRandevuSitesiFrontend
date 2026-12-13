<?php
$sayfabasligi = "Ana Sayfa - Klinik E-Randevu Portalı";
$sayfaaciklama = "Klinik E-Randevu Portalı ana sayfası, poliklinik bilgileri ve güncel klinik duyuruları.";
include "parcalar/ust.php";
?>

    <main>
        <section class="tanitim">
            <div>
                <span>Klinik Randevu Portalı</span>
                <h1>Klinik E-Randevu Portalı ile Hızlı ve Güvenli Randevu</h1>
                <p>
                    Uzman hekim kadromuzla poliklinik muayenelerinizi beklemeden planlayabilirsiniz.
                    Bölümünüzü ve doktorunuzu seçerek size uygun saate hemen randevu oluşturun.
                </p>
                <a href="doktorlar.php" class="buton">Randevu Al</a>
            </div>
        </section>

        <section>
            <h2>Polikliniklerimiz</h2>
            <p>Sık başvurulan bölümlerimiz hakkında temel bilgiler</p>
            <div class="kartlar">
                <article class="kart">
                    <h3>Dahiliye (İç Hastalıkları)</h3>
                    <p>Genel sağlık kontrolleri, kronik hastalık takibi ve kan tahlili değerlendirmeleri yapılmaktadır.</p>
                </article>
                <article class="kart">
                    <h3>Kardiyoloji</h3>
                    <p>Kalp ve damar sağlığı muayeneleri, EKG ve tansiyon takibi uzman hekimlerce yürütülür.</p>
                </article>
                <article class="kart">
                    <h3>Göz Hastalıkları</h3>
                    <p>Görme kusurları, göz tansiyonu ölçümü ve rutin göz muayeneleri randevu ile yapılır.</p>
                </article>
                <article class="kart">
                    <h3>Ortopedi ve Travmatoloji</h3>
                    <p>Eklem, kas ve spor yaralanmaları için tanı ve tedavi süreçleri takip edilmektedir.</p>
                </article>
            </div>
        </section>

        <section>
            <h2>Klinik Duyuruları</h2>
            <div class="duyurular">
                <div class="duyuru">
                    <span>12.12.2026</span>
                    <p>Muayene saatinizden en az 15 dakika önce kimliğinizle danışmaya başvurmanız gerekmektedir.</p>
                </div>
                <div class="duyuru">
                    <span>08.12.2026</span>
                    <p>Cumartesi günleri Dahiliye ve Göz Hastalıkları polikliniklerimiz 09:00 - 14:00 arası açıktır.</p>
                </div>
                <div class="duyuru">
                    <span>02.12.2026</span>
                    <p>Online randevu iptallerini randevu saatinden en geç 2 saat önce profilinizden yapabilirsiniz.</p>
                </div>
            </div>
        </section>
    </main>

<?php
// alt bolumu dahil et
include "parcalar/alt.php";
?>
