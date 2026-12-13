<?php
if ($_SERVER["REQUEST_METHOD"] != "POST") {
    header("Location: doktorlar.php");
    exit;
}

include "veriler/doktorlar.php";

$doktorid = isset($_POST["doktorid"]) ? (int)$_POST["doktorid"] : 0;
$tarih = isset($_POST["tarih"]) ? trim($_POST["tarih"]) : "";
$saat = isset($_POST["saat"]) ? trim($_POST["saat"]) : "";
$adsoyad = isset($_POST["adsoyad"]) ? trim($_POST["adsoyad"]) : "";
$tcno = isset($_POST["tcno"]) ? trim($_POST["tcno"]) : "";
$telefon = isset($_POST["telefon"]) ? trim($_POST["telefon"]) : "";
$eposta = isset($_POST["eposta"]) ? trim($_POST["eposta"]) : "";

$secilendoktor = null;
foreach ($doktorlar as $doktor) {
    if ($doktor["id"] == $doktorid) {
        $secilendoktor = $doktor;
        break;
    }
}

if ($secilendoktor == null || $tarih == "" || $saat == "" || $adsoyad == "" || $eposta == "") {
    header("Location: doktorlar.php");
    exit;
}

// randevu kodu uret ve json dosyasina kaydet
$randevukodu = "KRP-" . rand(1000, 9999);
$yenirandevu = [
    "kod" => $randevukodu,
    "doktorid" => $secilendoktor["id"],
    "doktor" => $secilendoktor["unvan"] . " " . $secilendoktor["adsoyad"],
    "sube" => $secilendoktor["sube"],
    "birim" => $secilendoktor["birim"],
    "tarih" => $tarih,
    "saat" => $saat,
    "adsoyad" => $adsoyad,
    "tcno" => $tcno,
    "telefon" => $telefon,
    "eposta" => $eposta
];

$dosya = "veriler/randevular.json";
$randevulistesi = [];
if (file_exists($dosya)) {
    $icerik = file_get_contents($dosya);
    $cozulen = json_decode($icerik, true);
    if (is_array($cozulen)) {
        $randevulistesi = $cozulen;
    }
}

$randevulistesi[] = $yenirandevu;
file_put_contents($dosya, json_encode($randevulistesi, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

$sayfabasligi = "Randevu Özet Fişi - Klinik E-Randevu Portalı";
include "parcalar/ust.php";
?>

    <main>
        <ol class="adimlar">
            <li class="tamam"><span>1</span> Branş &amp; Doktor</li>
            <li class="tamam"><span>2</span> Tarih &amp; Saat</li>
            <li class="tamam"><span>3</span> Kimlik ve İletişim</li>
            <li class="tamam"><span>4</span> Onay ve Özet Fişi</li>
        </ol>

        <section class="ozetfis">
            <div class="fisust">
                <span>Randevu Onaylandı</span>
                <h1>Randevu Özet Fişi</h1>
                <p>Klinik E-Randevu Portalı — Randevu Kodu: <strong><?php echo htmlspecialchars($yenirandevu["kod"]); ?></strong></p>
            </div>

            <div class="fisgovde">
                <div class="fissatir">
                    <span>Randevu Kodu</span>
                    <strong><?php echo htmlspecialchars($yenirandevu["kod"]); ?></strong>
                </div>
                <div class="fissatir">
                    <span>Şube</span>
                    <strong><?php echo htmlspecialchars($yenirandevu["sube"]); ?></strong>
                </div>
                <div class="fissatir">
                    <span>Poliklinik</span>
                    <strong><?php echo htmlspecialchars($yenirandevu["birim"]); ?></strong>
                </div>
                <div class="fissatir">
                    <span>Hekim</span>
                    <strong><?php echo htmlspecialchars($yenirandevu["doktor"]); ?></strong>
                </div>
                <div class="fissatir">
                    <span>Tarih ve Saat</span>
                    <strong><?php echo htmlspecialchars($yenirandevu["tarih"] . " - " . $yenirandevu["saat"]); ?></strong>
                </div>
                <div class="fissatir">
                    <span>Hasta Ad Soyad</span>
                    <strong><?php echo htmlspecialchars($yenirandevu["adsoyad"]); ?></strong>
                </div>
                <div class="fissatir">
                    <span>T.C. Kimlik No</span>
                    <strong><?php echo htmlspecialchars($yenirandevu["tcno"]); ?></strong>
                </div>
                <div class="fissatir">
                    <span>Telefon</span>
                    <strong><?php echo htmlspecialchars($yenirandevu["telefon"]); ?></strong>
                </div>
                <div class="fissatir">
                    <span>E-posta</span>
                    <strong><?php echo htmlspecialchars($yenirandevu["eposta"]); ?></strong>
                </div>
            </div>

            <div class="fisalt">
                <p>Muayene saatinizden en az 15 dakika önce kimliğinizle danışmaya başvurunuz.</p>
                <p>Örnek Mahallesi, Sağlık Caddesi No: 14, Merkez — 0 (000) 000 00 00</p>
            </div>
        </section>

        <div class="fisbutonlar">
            <a href="profil.php" class="buton">Randevularım</a>
            <a href="index.php" class="buton ikincilbuton">Ana Sayfa</a>
        </div>
    </main>

<?php
include "parcalar/alt.php";
?>
