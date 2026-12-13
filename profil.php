<?php
session_start();

if (!isset($_SESSION["kullanici"]) || !is_array($_SESSION["kullanici"])) {
    header("Location: girisyap.html");
    exit;
}

$kullanici = $_SESSION["kullanici"];
$kullanicieposta = strtolower(trim($kullanici["eposta"]));
$dosya = "veriler/randevular.json";
$randevulistesi = [];

if (file_exists($dosya)) {
    $icerik = file_get_contents($dosya);
    $cozulen = json_decode($icerik, true);
    if (is_array($cozulen)) {
        $randevulistesi = $cozulen;
    }
}

// iptal edilen randevuyu json dosyasindan sil
if ($_SERVER["REQUEST_METHOD"] == "POST" && isset($_POST["iptalkod"])) {
    $iptalkod = trim($_POST["iptalkod"]);
    $yeniliste = [];

    foreach ($randevulistesi as $kayit) {
        $kayiteposta = strtolower(trim($kayit["eposta"]));
        if ($kayit["kod"] == $iptalkod && $kayiteposta == $kullanicieposta) {
            continue;
        }
        $yeniliste[] = $kayit;
    }

    file_put_contents($dosya, json_encode($yeniliste, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
    header("Location: profil.php");
    exit;
}

$benimrandevularim = [];
foreach ($randevulistesi as $kayit) {
    if (strtolower(trim($kayit["eposta"])) == $kullanicieposta) {
        $benimrandevularim[] = $kayit;
    }
}

$adparca = explode(" ", trim($kullanici["adsoyad"]));
if (count($adparca) >= 2) {
    $basharf = strtoupper(substr($adparca[0], 0, 1) . substr($adparca[1], 0, 1));
} else {
    $basharf = strtoupper(substr($adparca[0], 0, 1));
}

$sayfabasligi = "Profilim - Klinik E-Randevu Portalı";
include "parcalar/ust.php";
?>

    <main>
        <div class="profilduzen">
            <section class="profilkarti">
                <div class="avatar"><?php echo htmlspecialchars($basharf); ?></div>
                <h1><?php echo htmlspecialchars($kullanici["adsoyad"]); ?></h1>
                <p><?php echo htmlspecialchars($kullanici["eposta"]); ?></p>

                <div class="profilozet">
                    <span>Toplam Aktif Randevu</span>
                    <strong><?php echo count($benimrandevularim); ?></strong>
                </div>

                <div class="profilbutonlar">
                    <a href="doktorlar.php" class="buton">Yeni Randevu Al</a>
                    <a href="cikis.php" class="buton ikincilbuton">Çıkış Yap</a>
                </div>
            </section>

            <section class="randevularim">
                <h2>Randevularım</h2>
                <p>Aktif randevularınızı buradan takip edebilir veya tek tıkla iptal edebilirsiniz.</p>

                <?php if (count($benimrandevularim) == 0) { ?>
                    <div class="boskutu">
                        <p>Henüz aktif bir randevunuz bulunmuyor.</p>
                        <a href="doktorlar.php" class="buton">Randevu Al</a>
                    </div>
                <?php } else { ?>
                    <div class="randevulistesi">
                        <?php foreach ($benimrandevularim as $randevu) { ?>
                            <article class="randevukarti">
                                <div class="randevuust">
                                    <span><?php echo htmlspecialchars($randevu["kod"]); ?></span>
                                    <strong><?php echo htmlspecialchars($randevu["tarih"] . " - " . $randevu["saat"]); ?></strong>
                                </div>
                                <h3><?php echo htmlspecialchars($randevu["doktor"]); ?></h3>
                                <p><?php echo htmlspecialchars($randevu["sube"] . " / " . $randevu["birim"]); ?></p>
                                <form action="profil.php" method="post">
                                    <input type="hidden" name="iptalkod" value="<?php echo htmlspecialchars($randevu["kod"]); ?>">
                                    <button type="submit" class="iptalbuton">Randevuyu İptal Et</button>
                                </form>
                            </article>
                        <?php } ?>
                    </div>
                <?php } ?>
            </section>
        </div>
    </main>

<?php
include "parcalar/alt.php";
?>
