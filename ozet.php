<?php
if ($_SERVER["REQUEST_METHOD"] != "POST") {
    header("Location: doktorlar.php");
    exit;
}

include "veriler/doktorlar.php";

$doktorid = 0;
$tarih = "";
$saat = "";
$adsoyad = "";
$tcno = "";
$telefon = "";
$eposta = "";

if (isset($_POST["doktorid"])) {
    $doktorid = (int)$_POST["doktorid"];
}
if (isset($_POST["tarih"])) {
    $tarih = trim($_POST["tarih"]);
}
if (isset($_POST["saat"])) {
    $saat = trim($_POST["saat"]);
}
if (isset($_POST["adsoyad"])) {
    $adsoyad = trim($_POST["adsoyad"]);
}
if (isset($_POST["tcno"])) {
    $tcno = trim($_POST["tcno"]);
}
if (isset($_POST["telefon"])) {
    $telefon = trim($_POST["telefon"]);
}
if (isset($_POST["eposta"])) {
    $eposta = trim($_POST["eposta"]);
}

$secilendoktor = null;
foreach ($doktorlar as $doktor) {
    if ($doktor["id"] == $doktorid) {
        $secilendoktor = $doktor;
        break;
    }
}

if ($secilendoktor == null || $tarih == "" || $saat == "" || $adsoyad == "" || $tcno == "" || $telefon == "" || $eposta == "") {
    header("Location: doktorlar.php");
    exit;
}

$dosya = "veriler/randevular.json";
$randevulistesi = [];
if (file_exists($dosya)) {
    $icerik = file_get_contents($dosya);
    $cozulen = json_decode($icerik, true);
    if ($cozulen) {
        $randevulistesi = $cozulen;
    }
}

// ayni doktor, tarih ve saat icin cakisma ve yenileme kontrolu
$cakisma = false;
$yenirandevu = null;

if (in_array($saat, $secilendoktor["dolusaatler"])) {
    $cakisma = true;
} else {
    foreach ($randevulistesi as $kayit) {
        if ($kayit["doktorid"] == $secilendoktor["id"] && $kayit["tarih"] == $tarih && $kayit["saat"] == $saat) {
            if (strtolower(trim($kayit["eposta"])) == strtolower($eposta)) {
                $yenirandevu = $kayit;
            } else {
                $cakisma = true;
            }
            break;
        }
    }
}

if ($cakisma == false && $yenirandevu == null) {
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

    $randevulistesi[] = $yenirandevu;
    file_put_contents($dosya, json_encode($randevulistesi, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
}

$sayfabasligi = "Randevu Özet Fişi - Klinik E-Randevu Portalı";
$sayfaaciklama = "Randevu onay bilgileri ve randevu özet fişi.";
include "parcalar/ust.php";
?>

    <main>
        <?php if ($cakisma) { ?>
            <ol class="adimlar">
                <li class="tamam"><span>1</span> Branş &amp; Doktor</li>
                <li class="aktif"><span>2</span> Tarih &amp; Saat</li>
                <li><span>3</span> Kimlik ve İletişim</li>
                <li><span>4</span> Onay ve Özet Fişi</li>
            </ol>

            <section class="uyarikutu">
                <h1>Saat Dolu</h1>
                <p>Seçilen saat dolu, lütfen başka bir saat seçin.</p>
                <a href="doktor-detay.php?id=<?php echo $secilendoktor["id"]; ?>" class="buton">Başka Saat Seç</a>
            </section>
        <?php } else { ?>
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
                    <p>Klinik E-Randevu Portalı - Randevu Kodu: <strong><?php echo $yenirandevu["kod"]; ?></strong></p>
                </div>

                <div class="fisgovde">
                    <div class="fissatir">
                        <span>Randevu Kodu</span>
                        <strong><?php echo $yenirandevu["kod"]; ?></strong>
                    </div>
                    <div class="fissatir">
                        <span>Şube</span>
                        <strong><?php echo $yenirandevu["sube"]; ?></strong>
                    </div>
                    <div class="fissatir">
                        <span>Poliklinik</span>
                        <strong><?php echo $yenirandevu["birim"]; ?></strong>
                    </div>
                    <div class="fissatir">
                        <span>Hekim</span>
                        <strong><?php echo $yenirandevu["doktor"]; ?></strong>
                    </div>
                    <div class="fissatir">
                        <span>Tarih ve Saat</span>
                        <strong><?php echo $yenirandevu["tarih"] . " - " . $yenirandevu["saat"]; ?></strong>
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
                    <p>Muayene saatinizden en az 15 dakika önce kimliğinizle danışmaya başvurun.</p>
                    <p>Örnek Mahallesi, Sağlık Caddesi No: 14, Merkez - 0 (000) 000 00 00</p>
                </div>
            </section>

            <div class="fisbutonlar">
                <a href="profil.php" class="buton">Randevularım</a>
                <a href="index.php" class="buton ikincilbuton">Ana Sayfa</a>
            </div>
        <?php } ?>
    </main>

<?php
include "parcalar/alt.php";
?>
