<?php
session_start();

if (isset($_GET["demo"]) && $_GET["demo"] == "1") {
    $_SESSION["kullanici"] = [
        "adsoyad" => "Örnek Kullanıcı",
        "eposta" => "ornek@klinikrandevu.example"
    ];
    header("Location: index.php");
    exit;
}

// formdan gelen eposta ve adsoyad bilgisini oturuma kaydet
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $eposta = "";
    $adsoyad = "";

    if (isset($_POST["eposta"])) {
        $eposta = trim($_POST["eposta"]);
    }

    if (isset($_POST["adsoyad"])) {
        $adsoyad = trim($_POST["adsoyad"]);
    }

    if ($eposta != "") {
        if ($adsoyad == "") {
            $parcalar = explode("@", $eposta);
            $adsoyad = ucfirst($parcalar[0]);
        }

        $_SESSION["kullanici"] = [
            "adsoyad" => $adsoyad,
            "eposta" => $eposta
        ];

        header("Location: index.php");
        exit;
    }
}

header("Location: girisyap.html");
exit;
?>
