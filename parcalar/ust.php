<?php
if (session_status() == PHP_SESSION_NONE) {
    session_start();
}

if (!isset($sayfabasligi)) {
    $sayfabasligi = "Klinik E-Randevu Portalı";
}

if (!isset($sayfaaciklama)) {
    $sayfaaciklama = "Klinik E-Randevu Portalı üzerinden poliklinik ve doktor seçerek online randevu alın.";
}
?>
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="<?php echo htmlspecialchars($sayfaaciklama); ?>">
    <title><?php echo htmlspecialchars($sayfabasligi); ?></title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header>
        <div class="kapsayici">
            <a href="index.php" class="klinikadi">Klinik E-Randevu Portalı</a>
            <nav>
                <a href="index.php">Ana Sayfa</a>
                <a href="doktorlar.php">Randevu Al</a>
                <?php // oturum durumuna gore menu gosterimi ?>
                <?php if (isset($_SESSION["kullanici"])) { ?>
                    <span><?php echo htmlspecialchars($_SESSION["kullanici"]["adsoyad"]); ?></span>
                    <a href="profil.php">Profilim</a>
                    <a href="cikis.php" class="buton">Çıkış</a>
                <?php } else { ?>
                    <a href="girisyap.html" class="buton">Giriş Yap</a>
                <?php } ?>
            </nav>
        </div>
    </header>
