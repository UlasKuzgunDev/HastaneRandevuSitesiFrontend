<?php
// ornek sube, poliklinik ve doktor verileri
$subeler = [
    "Merkez Şube",
    "Batı Şubesi"
];

$birimler = [
    "Dahiliye",
    "Kardiyoloji",
    "Göz Hastalıkları",
    "Ortopedi",
    "Nöroloji"
];

$doktorlar = [
    [
        "id" => 1,
        "unvan" => "Uzm. Dr.",
        "adsoyad" => "Kerem Aydın",
        "sube" => "Merkez Şube",
        "birim" => "Dahiliye",
        "ilgialanlari" => "Diyabet takibi, hipertansiyon, tiroid hastalıkları, genel sağlık taraması",
        "ozgecmis" => "İç hastalıkları alanında 11 yıldır kronik hastalık takibi ve koruyucu hekimlik üzerine çalışmaktadır.",
        "dolusaatler" => ["09:30", "11:00", "14:00"]
    ],
    [
        "id" => 2,
        "unvan" => "Uzm. Dr.",
        "adsoyad" => "Nalan Demir",
        "sube" => "Batı Şubesi",
        "birim" => "Dahiliye",
        "ilgialanlari" => "Mide rahatsızlıkları, vitamin eksiklikleri, kansızlık, metabolik sendrom",
        "ozgecmis" => "Genel dahiliye ve sindirim sistemi şikayetlerinin tanı ve takibi konusunda deneyimlidir.",
        "dolusaatler" => ["09:00", "10:30", "15:00"]
    ],
    [
        "id" => 3,
        "unvan" => "Doç. Dr.",
        "adsoyad" => "Murat Aksoy",
        "sube" => "Merkez Şube",
        "birim" => "Kardiyoloji",
        "ilgialanlari" => "Ritim bozuklukları, kalp damar hastalıkları, efor testi, tansiyon kontrolü",
        "ozgecmis" => "Kardiyoloji polikliniğinde EKG değerlendirmesi ve kalp damar risk analizi yapmaktadır.",
        "dolusaatler" => ["10:00", "11:30", "13:30", "15:30"]
    ],
    [
        "id" => 4,
        "unvan" => "Uzm. Dr.",
        "adsoyad" => "Elif Polat",
        "sube" => "Batı Şubesi",
        "birim" => "Kardiyoloji",
        "ilgialanlari" => "Hipertansiyon, kalp yetmezliği takibi, kolesterol yönetimi, göğüs ağrısı",
        "ozgecmis" => "Kalp sağlığı taramaları ve kronik damar hastalıkları takibinde 9 yıllık tecrübeye sahiptir.",
        "dolusaatler" => ["09:30", "13:30", "16:00"]
    ],
    [
        "id" => 5,
        "unvan" => "Op. Dr.",
        "adsoyad" => "Selin Kaya",
        "sube" => "Merkez Şube",
        "birim" => "Göz Hastalıkları",
        "ilgialanlari" => "Katarakt, göz tansiyonu, miyop, astigmat, göz kuruluğu",
        "ozgecmis" => "Kırma kusurları, göz tansiyonu ölçümü ve rutin göz muayeneleri üzerine uzmanlaşmıştır.",
        "dolusaatler" => ["09:00", "11:00", "14:30"]
    ],
    [
        "id" => 6,
        "unvan" => "Op. Dr.",
        "adsoyad" => "Burak Arslan",
        "sube" => "Batı Şubesi",
        "birim" => "Göz Hastalıkları",
        "ilgialanlari" => "Retina takibi, alerjik göz hastalıkları, şaşılık, kontakt lens muayenesi",
        "ozgecmis" => "Çocuk ve yetişkin göz muayeneleri ile ön segment hastalıkları tedavisini yürütmektedir.",
        "dolusaatler" => ["10:00", "14:00", "15:30"]
    ],
    [
        "id" => 7,
        "unvan" => "Op. Dr.",
        "adsoyad" => "Hakan Karahan",
        "sube" => "Merkez Şube",
        "birim" => "Ortopedi",
        "ilgialanlari" => "Diz ağrısı, menisküs, spor yaralanmaları, omuz sıkışması, kırık takibi",
        "ozgecmis" => "Kas-iskelet sistemi yaralanmaları ve eklem ağrıları üzerine 12 yıldır hizmet vermektedir.",
        "dolusaatler" => ["09:30", "10:30", "15:00"]
    ],
    [
        "id" => 8,
        "unvan" => "Doç. Dr.",
        "adsoyad" => "Zeynep Yılmaz",
        "sube" => "Batı Şubesi",
        "birim" => "Ortopedi",
        "ilgialanlari" => "Bel ve boyun ağrıları, eklem kireçlenmesi, ayak bileği burkulmaları, skolyoz",
        "ozgecmis" => "Omurga sağlığı ve eklem rahatsızlıklarında cerrahi dışı takip ve tedavi planlamaktadır.",
        "dolusaatler" => ["11:00", "13:30", "16:00"]
    ],
    [
        "id" => 9,
        "unvan" => "Uzm. Dr.",
        "adsoyad" => "Tolga Korkmaz",
        "sube" => "Merkez Şube",
        "birim" => "Nöroloji",
        "ilgialanlari" => "Migren, baş ağrısı, baş dönmesi, uyku bozuklukları, sinir sıkışması",
        "ozgecmis" => "Baş ağrısı çeşitleri ve periferik sinir sistemi hastalıkları alanında poliklinik hizmeti sunmaktadır.",
        "dolusaatler" => ["09:00", "11:30", "14:30"]
    ],
    [
        "id" => 10,
        "unvan" => "Prof. Dr.",
        "adsoyad" => "Ayşe Güneş",
        "sube" => "Batı Şubesi",
        "birim" => "Nöroloji",
        "ilgialanlari" => "Unutkanlık, epilepsi takibi, el titremesi, denge kaybı, uyuşma",
        "ozgecmis" => "Hareket bozuklukları ve bellek şikayetlerinin tanı süreçlerinde uzun yıllar görev yapmıştır.",
        "dolusaatler" => ["10:00", "14:00", "16:00"]
    ]
];
?>
