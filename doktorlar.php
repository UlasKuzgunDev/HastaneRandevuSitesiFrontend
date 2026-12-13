<?php
$sayfabasligi = "Doktor Seçimi - Klinik E-Randevu Portalı";
include "parcalar/ust.php";
include "veriler/doktorlar.php";
?>

    <main>
        <ol class="adimlar">
            <li class="aktif"><span>1</span> Branş &amp; Doktor</li>
            <li><span>2</span> Tarih &amp; Saat</li>
            <li><span>3</span> Kimlik ve İletişim</li>
            <li><span>4</span> Onay ve Özet Fişi</li>
        </ol>

        <section class="filtreler">
            <h1>Branş ve Doktor Seçimi</h1>
            <p>Şube, poliklinik veya hastalık adına göre arama yaparak size uygun hekimi seçebilirsiniz.</p>
            <div class="filtrealan">
                <div>
                    <label for="subesecim">Şube</label>
                    <select id="subesecim">
                        <option value="">Tüm Şubeler</option>
                        <?php foreach ($subeler as $sube) { ?>
                            <option value="<?php echo htmlspecialchars($sube); ?>"><?php echo htmlspecialchars($sube); ?></option>
                        <?php } ?>
                    </select>
                </div>
                <div>
                    <label for="birimsecim">Poliklinik</label>
                    <select id="birimsecim">
                        <option value="">Tüm Poliklinikler</option>
                        <?php foreach ($birimler as $birim) { ?>
                            <option value="<?php echo htmlspecialchars($birim); ?>"><?php echo htmlspecialchars($birim); ?></option>
                        <?php } ?>
                    </select>
                </div>
                <div>
                    <label for="aramakutusu">Doktor veya Hastalık Ara</label>
                    <input type="text" id="aramakutusu" placeholder="Örn: migren, kardiyoloji, Kerem">
                </div>
            </div>
            <p id="sonucbilgi">Toplam <?php echo count($doktorlar); ?> doktor listeleniyor.</p>
        </section>

        <section class="doktorlistesi" id="doktorlistesi">
            <?php // doktor kartlarini dizi uzerinden listele ?>
            <?php foreach ($doktorlar as $doktor) { ?>
                <?php
                $adparca = explode(" ", $doktor["adsoyad"]);
                $basharf = substr($adparca[0], 0, 1) . substr($adparca[1], 0, 1);
                $aramametni = $doktor["unvan"] . " " . $doktor["adsoyad"] . " " . $doktor["sube"] . " " . $doktor["birim"] . " " . $doktor["ilgialanlari"];
                ?>
                <article class="doktorkarti"
                    data-sube="<?php echo htmlspecialchars($doktor["sube"]); ?>"
                    data-birim="<?php echo htmlspecialchars($doktor["birim"]); ?>"
                    data-arama="<?php echo htmlspecialchars($aramametni); ?>">
                    <div class="doktorust">
                        <div class="avatar"><?php echo htmlspecialchars($basharf); ?></div>
                        <div>
                            <span><?php echo htmlspecialchars($doktor["unvan"]); ?></span>
                            <h3><?php echo htmlspecialchars($doktor["adsoyad"]); ?></h3>
                            <p><?php echo htmlspecialchars($doktor["sube"]); ?> / <?php echo htmlspecialchars($doktor["birim"]); ?></p>
                        </div>
                    </div>
                    <p><strong>İlgi Alanları:</strong> <?php echo htmlspecialchars($doktor["ilgialanlari"]); ?></p>
                    <a href="doktor-detay.php?id=<?php echo $doktor["id"]; ?>" class="buton">Randevu Al</a>
                </article>
            <?php } ?>
        </section>

        <p id="bosmesaj" hidden>Seçtiğiniz kriterlere uygun doktor bulunamadı.</p>
    </main>

<?php
include "parcalar/alt.php";
?>
