<?php
include "veriler/doktorlar.php";

// url parametresinden secilen doktoru bul
$secilendoktor = null;
if (isset($_GET["id"])) {
    $doktorid = (int)$_GET["id"];
    foreach ($doktorlar as $doktor) {
        if ($doktor["id"] == $doktorid) {
            $secilendoktor = $doktor;
            break;
        }
    }
}

if ($secilendoktor == null) {
    header("Location: doktorlar.php");
    exit;
}

$sayfabasligi = $secilendoktor["unvan"] . " " . $secilendoktor["adsoyad"] . " - Klinik E-Randevu Portalı";
$sayfaaciklama = $secilendoktor["unvan"] . " " . $secilendoktor["adsoyad"] . " (" . $secilendoktor["birim"] . ") için tarih ve saat seçerek randevu alın.";
include "parcalar/ust.php";

$adparca = explode(" ", $secilendoktor["adsoyad"]);
$basharf = substr($adparca[0], 0, 1) . substr($adparca[1], 0, 1);
$ilgiler = explode(",", $secilendoktor["ilgialanlari"]);

$gunadlari = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
$ayadlari = ["", "Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];

$gunler = [];
for ($i = 0; $i < 5; $i++) {
    $zaman = strtotime("+" . $i . " day");
    $gunler[] = [
        "deger" => date("d.m.Y", $zaman),
        "gunno" => date("d", $zaman),
        "ay" => $ayadlari[(int)date("n", $zaman)],
        "gunadi" => $gunadlari[(int)date("w", $zaman)]
    ];
}

// bu doktora daha once alinmis tarih ve saatleri json dosyasindan oku
$alinanlar = [];
$dosya = "veriler/randevular.json";
if (file_exists($dosya)) {
    $icerik = file_get_contents($dosya);
    $kayitlar = json_decode($icerik, true);
    if ($kayitlar) {
        foreach ($kayitlar as $kayit) {
            if ($kayit["doktorid"] == $secilendoktor["id"]) {
                $alinanlar[] = $kayit["tarih"] . "|" . $kayit["saat"];
            }
        }
    }
}

$ilkgun = $gunler[0]["deger"];
$sabahsaatleri = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30"];
$oglesaatleri = ["13:30", "14:00", "14:30", "15:00", "15:30", "16:00"];

$varsayilanad = "";
$varsayilaneposta = "";
if (isset($_SESSION["kullanici"])) {
    $varsayilanad = $_SESSION["kullanici"]["adsoyad"];
    $varsayilaneposta = $_SESSION["kullanici"]["eposta"];
}
?>

    <main>
        <ol class="adimlar">
            <li class="tamam"><span>1</span> Branş &amp; Doktor</li>
            <li class="aktif"><span>2</span> Tarih &amp; Saat</li>
            <li class="aktif"><span>3</span> Kimlik ve İletişim</li>
            <li><span>4</span> Onay ve Özet Fişi</li>
        </ol>

        <div class="detayduzen">
            <section class="doktorprofil">
                <div class="doktorust">
                    <div class="avatar"><?php echo $basharf; ?></div>
                    <div>
                        <span><?php echo $secilendoktor["unvan"]; ?></span>
                        <h1><?php echo $secilendoktor["adsoyad"]; ?></h1>
                        <p><?php echo $secilendoktor["sube"]; ?> / <?php echo $secilendoktor["birim"]; ?></p>
                    </div>
                </div>

                <h2>İlgi Alanları</h2>
                <div class="etiketler">
                    <?php foreach ($ilgiler as $ilgi) { ?>
                        <span><?php echo trim($ilgi); ?></span>
                    <?php } ?>
                </div>

                <h2>Hekim Özgeçmişi</h2>
                <p><?php echo $secilendoktor["ozgecmis"]; ?></p>

                <a href="doktorlar.php">← Doktor Listesine Dön</a>
            </section>

            <section class="randevupanel" id="randevupanel" data-alinanlar="<?php echo implode(",", $alinanlar); ?>">
                <h2>Tarih ve Saat Seçimi</h2>
                <p>Tarih ve uygun bir saat seçin.</p>

                <div class="gunkutulari">
                    <?php foreach ($gunler as $sira => $gun) { ?>
                        <button type="button" class="gunkutu<?php if ($sira == 0) { echo " aktif"; } ?>" data-tarih="<?php echo $gun["deger"]; ?>">
                            <strong><?php echo $gun["gunno"] . " " . $gun["ay"]; ?></strong>
                            <span><?php echo $gun["gunadi"]; ?></span>
                        </button>
                    <?php } ?>
                </div>

                <h3>Sabah</h3>
                <div class="saatler">
                    <?php foreach ($sabahsaatleri as $saat) { ?>
                        <?php
                        $sabitdolu = in_array($saat, $secilendoktor["dolusaatler"]);
                        $kayitdolu = in_array($ilkgun . "|" . $saat, $alinanlar);
                        ?>
                        <button type="button" class="saatbuton" data-saat="<?php echo $saat; ?>"<?php if ($sabitdolu) { echo ' data-sabitdolu="1"'; } ?><?php if ($sabitdolu || $kayitdolu) { echo " disabled"; } ?>>
                            <?php echo $saat; ?>
                        </button>
                    <?php } ?>
                </div>

                <h3>Öğleden Sonra</h3>
                <div class="saatler">
                    <?php foreach ($oglesaatleri as $saat) { ?>
                        <?php
                        $sabitdolu = in_array($saat, $secilendoktor["dolusaatler"]);
                        $kayitdolu = in_array($ilkgun . "|" . $saat, $alinanlar);
                        ?>
                        <button type="button" class="saatbuton" data-saat="<?php echo $saat; ?>"<?php if ($sabitdolu) { echo ' data-sabitdolu="1"'; } ?><?php if ($sabitdolu || $kayitdolu) { echo " disabled"; } ?>>
                            <?php echo $saat; ?>
                        </button>
                    <?php } ?>
                </div>

                <p id="secimbilgi">Seçilen Tarih: <?php echo $ilkgun; ?> - Saat seçilmedi.</p>
            </section>
        </div>

        <section class="hastaform">
            <form id="randevuform" action="ozet.php" method="post">
                <input type="hidden" name="doktorid" value="<?php echo $secilendoktor["id"]; ?>">
                <input type="hidden" name="tarih" id="secilentarih" value="<?php echo $ilkgun; ?>">
                <input type="hidden" name="saat" id="secilensaat" value="">

                <fieldset>
                    <legend>Hasta Kimlik ve İletişim Bilgileri</legend>
                    <div class="formizgara">
                        <div>
                            <label for="adsoyad">Ad Soyad</label>
                            <input type="text" id="adsoyad" name="adsoyad" value="<?php echo htmlspecialchars($varsayilanad); ?>" placeholder="Adınız ve soyadınız" required>
                        </div>
                        <div>
                            <label for="tcno">T.C. Kimlik No</label>
                            <input type="text" id="tcno" name="tcno" maxlength="11" pattern="[0-9]{11}" inputmode="numeric" placeholder="11 haneli T.C. kimlik no" required>
                        </div>
                        <div>
                            <label for="telefon">Telefon</label>
                            <input type="tel" id="telefon" name="telefon" placeholder="0 (5XX) XXX XX XX" required>
                        </div>
                        <div>
                            <label for="eposta">E-posta</label>
                            <input type="email" id="eposta" name="eposta" value="<?php echo htmlspecialchars($varsayilaneposta); ?>" placeholder="ornek@klinikrandevu.example" required>
                        </div>
                    </div>
                    <p id="formhata" hidden></p>
                    <button type="submit" class="buton">Randevuyu Onayla</button>
                </fieldset>
            </form>
        </section>
    </main>

<?php
include "parcalar/alt.php";
?>
