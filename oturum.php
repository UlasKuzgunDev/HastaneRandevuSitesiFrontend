<?php
session_start();

if (isset($_GET["demo"]) && $_GET["demo"] == "1") {
    $_SESSION["kullanici"] = "Demo Kullanıcı";
    header("Location: index.php");
    exit;
}

// formdan gelen kullanici bilgisini oturuma kaydet
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $kullanici = "";

    if (isset($_POST["isim"]) && trim($_POST["isim"]) != "") {
        $kullanici = trim($_POST["isim"]);
        if (isset($_POST["soyisim"]) && trim($_POST["soyisim"]) != "") {
            $kullanici = $kullanici . " " . trim($_POST["soyisim"]);
        }
    } elseif (isset($_POST["email"]) && trim($_POST["email"]) != "") {
        $kullanici = trim($_POST["email"]);
    } elseif (isset($_POST["kullanici"]) && trim($_POST["kullanici"]) != "") {
        $kullanici = trim($_POST["kullanici"]);
    }

    if ($kullanici != "") {
        $_SESSION["kullanici"] = $kullanici;
        header("Location: index.php");
        exit;
    }
}

header("Location: girisyap.html");
exit;
?>
