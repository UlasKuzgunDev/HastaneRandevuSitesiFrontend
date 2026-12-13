<?php
session_start();

// oturumu temizle ve sonlandir
$_SESSION = array();
session_destroy();

header("Location: index.php");
exit;
?>
