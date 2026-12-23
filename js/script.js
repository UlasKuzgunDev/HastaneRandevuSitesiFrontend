var eskikullanicilar = JSON.parse(localStorage.getItem("kullanicilar") || "[]");
var kullanicilar = [];
var adminvar = false;
for (var i = 0; i < eskikullanicilar.length; i++) {
    var k = eskikullanicilar[i];
    var kullaniciadi = k.eposta || k.kullaniciAdi;
    if (!kullaniciadi) {
        continue;
    }
    kullanicilar.push({
        adsoyad: k.adsoyad || kullaniciadi.charAt(0).toUpperCase() + kullaniciadi.slice(1),
        eposta: kullaniciadi,
        sifre: k.sifre
    });
    if (kullaniciadi.toLowerCase() == "admin") {
        adminvar = true;
    }
}
if (!adminvar) {
    kullanicilar.push({
        adsoyad: "Admin",
        eposta: "admin",
        sifre: "admin"
    });
}
localStorage.setItem("kullanicilar", JSON.stringify(kullanicilar));

var ornekdoktorlar = [
    {
        id: 1,
        unvan: "Uzm. Dr.",
        adsoyad: "Ad Soyad",
        sube: "Merkez Şube",
        birim: "Dahiliye",
        ilgialanlari: "Diyabet takibi, hipertansiyon, tiroid hastalıkları, genel sağlık taraması",
        ozgecmis: "İç hastalıkları alanında 11 yıldır kronik hastalık takibi ve koruyucu hekimlik üzerine çalışmaktadır.",
        dolusaatler: ["09:30", "11:00", "14:00"]
    },
    {
        id: 2,
        unvan: "Uzm. Dr.",
        adsoyad: "Ad Soyad",
        sube: "Batı Şubesi",
        birim: "Dahiliye",
        ilgialanlari: "Mide rahatsızlıkları, vitamin eksiklikleri, kansızlık, metabolik sendrom",
        ozgecmis: "Genel dahiliye ve sindirim sistemi şikayetlerinin tanı ve takibi konusunda deneyimlidir.",
        dolusaatler: ["09:00", "10:30", "15:00"]
    },
    {
        id: 3,
        unvan: "Doç. Dr.",
        adsoyad: "Ad Soyad",
        sube: "Merkez Şube",
        birim: "Kardiyoloji",
        ilgialanlari: "Ritim bozuklukları, kalp damar hastalıkları, efor testi, tansiyon kontrolü",
        ozgecmis: "Kardiyoloji polikliniğinde EKG değerlendirmesi ve kalp damar risk analizi yapmaktadır.",
        dolusaatler: ["10:00", "11:30", "13:30", "15:30"]
    },
    {
        id: 4,
        unvan: "Uzm. Dr.",
        adsoyad: "Ad Soyad",
        sube: "Batı Şubesi",
        birim: "Kardiyoloji",
        ilgialanlari: "Hipertansiyon, kalp yetmezliği takibi, kolesterol yönetimi, göğüs ağrısı",
        ozgecmis: "Kalp sağlığı taramaları ve kronik damar hastalıkları takibinde 9 yıllık tecrübeye sahiptir.",
        dolusaatler: ["09:30", "13:30", "16:00"]
    },
    {
        id: 5,
        unvan: "Op. Dr.",
        adsoyad: "Ad Soyad",
        sube: "Merkez Şube",
        birim: "Göz Hastalıkları",
        ilgialanlari: "Katarakt, göz tansiyonu, miyop, astigmat, göz kuruluğu",
        ozgecmis: "Kırma kusurları, göz tansiyonu ölçümü ve rutin göz muayeneleri üzerine uzmanlaşmıştır.",
        dolusaatler: ["09:00", "11:00", "14:30"]
    },
    {
        id: 6,
        unvan: "Op. Dr.",
        adsoyad: "Ad Soyad",
        sube: "Batı Şubesi",
        birim: "Göz Hastalıkları",
        ilgialanlari: "Retina takibi, alerjik göz hastalıkları, şaşılık, kontakt lens muayenesi",
        ozgecmis: "Çocuk ve yetişkin göz muayeneleri ile ön segment hastalıkları tedavisini yürütmektedir.",
        dolusaatler: ["10:00", "14:00", "15:30"]
    },
    {
        id: 7,
        unvan: "Op. Dr.",
        adsoyad: "Ad Soyad",
        sube: "Merkez Şube",
        birim: "Ortopedi",
        ilgialanlari: "Diz ağrısı, menisküs, spor yaralanmaları, omuz sıkışması, kırık takibi",
        ozgecmis: "Kas-iskelet sistemi yaralanmaları ve eklem ağrıları üzerine 12 yıldır hizmet vermektedir.",
        dolusaatler: ["09:30", "10:30", "15:00"]
    },
    {
        id: 8,
        unvan: "Doç. Dr.",
        adsoyad: "Ad Soyad",
        sube: "Batı Şubesi",
        birim: "Ortopedi",
        ilgialanlari: "Bel ve boyun ağrıları, eklem kireçlenmesi, ayak bileği burkulmaları, skolyoz",
        ozgecmis: "Omurga sağlığı ve eklem rahatsızlıklarında cerrahi dışı takip ve tedavi planlamaktadır.",
        dolusaatler: ["11:00", "13:30", "16:00"]
    },
    {
        id: 9,
        unvan: "Uzm. Dr.",
        adsoyad: "Ad Soyad",
        sube: "Merkez Şube",
        birim: "Nöroloji",
        ilgialanlari: "Migren, baş ağrısı, baş dönmesi, uyku bozuklukları, sinir sıkışması",
        ozgecmis: "Baş ağrısı çeşitleri ve periferik sinir sistemi hastalıkları alanında poliklinik hizmeti sunmaktadır.",
        dolusaatler: ["09:00", "11:30", "14:30"]
    },
    {
        id: 10,
        unvan: "Prof. Dr.",
        adsoyad: "Ad Soyad",
        sube: "Batı Şubesi",
        birim: "Nöroloji",
        ilgialanlari: "Unutkanlık, epilepsi takibi, el titremesi, denge kaybı, uyuşma",
        ozgecmis: "Hareket bozuklukları ve bellek şikayetlerinin tanı süreçlerinde uzun yıllar görev yapmıştır.",
        dolusaatler: ["10:00", "14:00", "16:00"]
    }
];

localStorage.setItem("doktorlar", JSON.stringify(ornekdoktorlar));
var doktorlar = ornekdoktorlar;

function kullanicibul(eposta) {
    for (var i = 0; i < kullanicilar.length; i++) {
        if (kullanicilar[i].eposta.toLowerCase() == eposta.toLowerCase()) {
            return kullanicilar[i];
        }
    }
    return null;
}

var kullanicimetin = localStorage.getItem("kullanici");
var kullanici = null;
if (kullanicimetin) {
    kullanici = JSON.parse(kullanicimetin);
    if (!kullanici || !kullanici.eposta || !kullanicibul(kullanici.eposta)) {
        localStorage.removeItem("kullanici");
        kullanici = null;
    }
}

var randevumetin = localStorage.getItem("randevular");
var randevular = [];
if (randevumetin) {
    randevular = JSON.parse(randevumetin);
}

function cikisyap() {
    localStorage.removeItem("kullanici");
    window.location.href = "index.html";
}

// jQuery uygulaması 1: gizli çıkış onay mesajını göster / gizle
function cikissor(olay) {
    olay.preventDefault();
    $("#cikissoru").stop(true, true).fadeIn(200);
    $("#cikishayir").trigger("focus");
}

function cikissorukapat() {
    $("#cikissoru").stop(true, true).fadeOut(200);
}

$("#cikisevet").on("click", cikisyap);
$("#cikishayir").on("click", cikissorukapat);
$("#cikissoru").on("click", function (olay) {
    if (olay.target == this) {
        cikissorukapat();
    }
});
$(document).on("keydown", function (olay) {
    if (olay.key == "Escape") {
        cikissorukapat();
    }
});

function basharfuret(adsoyad) {
    var parcalar = adsoyad.trim().split(" ");
    if (parcalar.length >= 2 && parcalar[1] != "") {
        return (parcalar[0].charAt(0) + parcalar[1].charAt(0)).toLocaleUpperCase("tr");
    }
    return parcalar[0].charAt(0).toLocaleUpperCase("tr");
}

var ustmenu = document.getElementById("ustmenu");
if (ustmenu && kullanici) {
    ustmenu.innerHTML = "";

    var anasayfalink = document.createElement("a");
    anasayfalink.href = "index.html";
    anasayfalink.textContent = "Ana Sayfa";
    ustmenu.appendChild(anasayfalink);

    var randevulink = document.createElement("a");
    randevulink.href = "doktorlar.html";
    randevulink.textContent = "Randevu Al";
    ustmenu.appendChild(randevulink);

    var adspan = document.createElement("span");
    adspan.textContent = kullanici.adsoyad;
    ustmenu.appendChild(adspan);

    var profillink = document.createElement("a");
    profillink.href = "profil.html";
    profillink.textContent = "Profilim";
    ustmenu.appendChild(profillink);

    var cikislink = document.createElement("a");
    cikislink.href = "#";
    cikislink.className = "buton";
    cikislink.textContent = "Çıkış";
    cikislink.addEventListener("click", cikissor);
    ustmenu.appendChild(cikislink);
}

var girisform = document.getElementById("girisform");
var kayitform = document.getElementById("kayitform");
if (kullanici && (girisform || kayitform)) {
    window.location.href = "index.html";
}

if (girisform) {
    girisform.addEventListener("submit", function (olay) {
        olay.preventDefault();
        var eposta = document.getElementById("email").value.trim();
        var sifre = document.getElementById("sifre").value;
        var formhata = document.getElementById("formhata");
        var bulunankullanici = kullanicibul(eposta);

        if (bulunankullanici == null || bulunankullanici.sifre != sifre) {
            formhata.textContent = "Kullanıcı adı/e-posta veya şifre hatalı.";
            formhata.hidden = false;
            return;
        }

        localStorage.setItem("kullanici", JSON.stringify({
            adsoyad: bulunankullanici.adsoyad,
            eposta: bulunankullanici.eposta
        }));
        window.location.href = "index.html";
    });
}

if (kayitform) {
    kayitform.addEventListener("submit", function (olay) {
        olay.preventDefault();
        var adsoyad = document.getElementById("isim").value.trim();
        var eposta = document.getElementById("email").value.trim();
        var sifre = document.getElementById("sifre").value;
        var sifretekrar = document.getElementById("sifre-tekrar").value;
        var formhata = document.getElementById("formhata");

        if (sifre != sifretekrar) {
            formhata.textContent = "Şifreler eşleşmiyor.";
            formhata.hidden = false;
            return;
        }

        if (kullanicibul(eposta) != null) {
            formhata.textContent = "Bu kullanıcı adı/e-posta zaten kayıtlı.";
            formhata.hidden = false;
            return;
        }

        kullanicilar.push({
            adsoyad: adsoyad,
            eposta: eposta,
            sifre: sifre
        });
        localStorage.setItem("kullanicilar", JSON.stringify(kullanicilar));

        localStorage.setItem("kullanici", JSON.stringify({
            adsoyad: adsoyad,
            eposta: eposta
        }));
        window.location.href = "index.html";
    });
}

var doktorlistesi = document.getElementById("doktorlistesi");
if (doktorlistesi) {
    var subesecim = document.getElementById("subesecim");
    var birimsecim = document.getElementById("birimsecim");
    var aramakutusu = document.getElementById("aramakutusu");
    var sonucbilgi = document.getElementById("sonucbilgi");
    var bosmesaj = document.getElementById("bosmesaj");
    var subeler = [];
    var birimler = [];

    for (var i = 0; i < doktorlar.length; i++) {
        if (subeler.indexOf(doktorlar[i].sube) == -1) {
            subeler.push(doktorlar[i].sube);
        }
        if (birimler.indexOf(doktorlar[i].birim) == -1) {
            birimler.push(doktorlar[i].birim);
        }
    }

    for (var i = 0; i < subeler.length; i++) {
        var sopt = document.createElement("option");
        sopt.value = subeler[i];
        sopt.textContent = subeler[i];
        subesecim.appendChild(sopt);
    }

    for (var i = 0; i < birimler.length; i++) {
        var bopt = document.createElement("option");
        bopt.value = birimler[i];
        bopt.textContent = birimler[i];
        birimsecim.appendChild(bopt);
    }

    var karthtml = "";
    for (var i = 0; i < doktorlar.length; i++) {
        var d = doktorlar[i];
        var aramametni = d.unvan + " " + d.adsoyad + " " + d.sube + " " + d.birim + " " + d.ilgialanlari;
        karthtml = karthtml +
            '<article class="doktorkarti" data-sube="' + d.sube + '" data-birim="' + d.birim + '" data-arama="' + aramametni + '">' +
                '<div class="doktorust">' +
                    '<div class="avatar">' + basharfuret(d.adsoyad) + '</div>' +
                    '<div>' +
                        '<span>' + d.unvan + '</span>' +
                        '<h3>' + d.adsoyad + '</h3>' +
                        '<p>' + d.sube + ' / ' + d.birim + '</p>' +
                    '</div>' +
                '</div>' +
                '<p><strong>İlgi Alanları:</strong> ' + d.ilgialanlari + '</p>' +
                '<a href="doktor-detay.html?id=' + d.id + '" class="buton">Randevu Al</a>' +
            '</article>';
    }
    doktorlistesi.innerHTML = karthtml;

    var doktorkartlari = document.querySelectorAll(".doktorkarti");

    function doktorfiltrele() {
        var secilensube = subesecim.value;
        var secilenbirim = birimsecim.value;
        var arananmetin = aramakutusu.value.trim().toLocaleLowerCase("tr");
        var gorunensayi = 0;

        for (var i = 0; i < doktorkartlari.length; i++) {
            var kart = doktorkartlari[i];
            var kartsube = kart.getAttribute("data-sube");
            var kartbirim = kart.getAttribute("data-birim");
            var kartarama = kart.getAttribute("data-arama").toLocaleLowerCase("tr");

            var subeuygun = (secilensube == "" || kartsube == secilensube);
            var birimuygun = (secilenbirim == "" || kartbirim == secilenbirim);
            var aramauygun = (arananmetin == "" || kartarama.indexOf(arananmetin) != -1);

            if (subeuygun && birimuygun && aramauygun) {
                kart.style.display = "flex";
                gorunensayi = gorunensayi + 1;
            } else {
                kart.style.display = "none";
            }
        }

        sonucbilgi.textContent = "Toplam " + gorunensayi + " doktor listeleniyor.";
        if (gorunensayi == 0) {
            bosmesaj.hidden = false;
        } else {
            bosmesaj.hidden = true;
        }
    }

    sonucbilgi.textContent = "Toplam " + doktorlar.length + " doktor listeleniyor.";
    subesecim.addEventListener("change", doktorfiltrele);
    birimsecim.addEventListener("change", doktorfiltrele);
    aramakutusu.addEventListener("input", doktorfiltrele);

    for (var j = 0; j < doktorkartlari.length; j++) {
        doktorkartlari[j].addEventListener("click", function () {
            for (var k = 0; k < doktorkartlari.length; k++) {
                doktorkartlari[k].classList.remove("secili");
            }
            this.classList.add("secili");
        });
    }
}

var randevuform = document.getElementById("randevuform");
if (randevuform) {
    var parametre = new URLSearchParams(window.location.search);
    var doktorid = parseInt(parametre.get("id"), 10);
    var secilendoktor = null;

    for (var i = 0; i < doktorlar.length; i++) {
        if (doktorlar[i].id == doktorid) {
            secilendoktor = doktorlar[i];
            break;
        }
    }

    if (secilendoktor == null) {
        window.location.href = "doktorlar.html";
    } else {
        document.title = secilendoktor.unvan + " " + secilendoktor.adsoyad + " - Klinik E-Randevu Portalı";
        document.getElementById("doktoravatar").textContent = basharfuret(secilendoktor.adsoyad);
        document.getElementById("doktorunvan").textContent = secilendoktor.unvan;
        document.getElementById("doktorad").textContent = secilendoktor.adsoyad;
        document.getElementById("doktorbirim").textContent = secilendoktor.sube + " / " + secilendoktor.birim;
        document.getElementById("doktorozgecmis").textContent = secilendoktor.ozgecmis;

        var ilgiler = secilendoktor.ilgialanlari.split(",");
        var ilgikutu = document.getElementById("doktorilgiler");
        for (var i = 0; i < ilgiler.length; i++) {
            var ilgimadde = document.createElement("li");
            var ilgi = ilgiler[i].trim();
            ilgimadde.textContent = ilgi.charAt(0).toLocaleUpperCase("tr") + ilgi.slice(1);
            ilgikutu.appendChild(ilgimadde);
        }

        var gunadlari = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
        var ayadlari = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
        var gunkutulari = document.getElementById("gunkutulari");
        var secilentarih = document.getElementById("secilentarih");
        var secilensaat = document.getElementById("secilensaat");
        var secimbilgi = document.getElementById("secimbilgi");
        var formhata = document.getElementById("formhata");

        var eklenengun = 0;
        var gunsayac = 0;
        while (eklenengun < 5) {
            var tarih = new Date();
            tarih.setDate(tarih.getDate() + gunsayac);
            gunsayac = gunsayac + 1;
            if (tarih.getDay() == 0) {
                continue;
            }
            var gunno = tarih.getDate();
            var ayno = tarih.getMonth() + 1;
            var gunyazi = "" + gunno;
            if (gunno < 10) {
                gunyazi = "0" + gunno;
            }
            var ayyazi = "" + ayno;
            if (ayno < 10) {
                ayyazi = "0" + ayno;
            }
            var deger = gunyazi + "." + ayyazi + "." + tarih.getFullYear();

            var gbuton = document.createElement("button");
            gbuton.type = "button";
            gbuton.className = "gunkutu";
            if (eklenengun == 0) {
                gbuton.className = "gunkutu aktif";
                secilentarih.value = deger;
            }
            gbuton.setAttribute("data-tarih", deger);
            gbuton.innerHTML = "<strong>" + gunyazi + " " + ayadlari[tarih.getMonth()] + "</strong><span>" + gunadlari[tarih.getDay()] + "</span>";
            gunkutulari.appendChild(gbuton);
            eklenengun = eklenengun + 1;
        }

        var sabahsaatleri = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30"];
        var oglesaatleri = ["13:30", "14:00", "14:30", "15:00", "15:30", "16:00"];
        var sabahkutu = document.getElementById("sabahsaatler");
        var oglekutu = document.getElementById("oglesaatler");

        for (var i = 0; i < sabahsaatleri.length; i++) {
            var sbuton = document.createElement("button");
            sbuton.type = "button";
            sbuton.className = "saatbuton";
            sbuton.setAttribute("data-saat", sabahsaatleri[i]);
            sbuton.textContent = sabahsaatleri[i];
            sabahkutu.appendChild(sbuton);
        }

        for (var i = 0; i < oglesaatleri.length; i++) {
            var obuton = document.createElement("button");
            obuton.type = "button";
            obuton.className = "saatbuton";
            obuton.setAttribute("data-saat", oglesaatleri[i]);
            obuton.textContent = oglesaatleri[i];
            oglekutu.appendChild(obuton);
        }

        var gunbutonlari = document.querySelectorAll(".gunkutu");
        var saatbutonlari = document.querySelectorAll(".saatbuton");

        function saatdolumu(tarihdeger, saatdeger) {
            if (secilendoktor.dolusaatler.indexOf(saatdeger) != -1) {
                return true;
            }
            var tarihparca = tarihdeger.split(".");
            var saatparca = saatdeger.split(":");
            var randevuzamani = new Date(tarihparca[2], tarihparca[1] - 1, tarihparca[0], saatparca[0], saatparca[1]);
            if (randevuzamani <= new Date()) {
                return true;
            }
            if (randevuzamani.getDay() == 6 && saatdeger >= "14:00") {
                return true;
            }
            for (var i = 0; i < randevular.length; i++) {
                if (randevular[i].doktorid == secilendoktor.id && randevular[i].tarih == tarihdeger && randevular[i].saat == saatdeger) {
                    return true;
                }
            }
            return false;
        }

        function secimyaziguncelle() {
            if (secilensaat.value != "") {
                secimbilgi.textContent = "Seçilen Tarih: " + secilentarih.value + " - Saat: " + secilensaat.value;
            } else {
                secimbilgi.textContent = "Seçilen Tarih: " + secilentarih.value + " - Saat seçilmedi.";
            }
        }

        function saatguncelle() {
            for (var i = 0; i < saatbutonlari.length; i++) {
                var buton = saatbutonlari[i];
                var saatdeger = buton.getAttribute("data-saat");
                if (saatdolumu(secilentarih.value, saatdeger)) {
                    buton.disabled = true;
                    buton.classList.remove("aktif");
                    if (secilensaat.value == saatdeger) {
                        secilensaat.value = "";
                    }
                } else {
                    buton.disabled = false;
                }
            }
        }

        saatguncelle();
        secimyaziguncelle();

        for (var g = 0; g < gunbutonlari.length; g++) {
            gunbutonlari[g].addEventListener("click", function () {
                for (var x = 0; x < gunbutonlari.length; x++) {
                    gunbutonlari[x].classList.remove("aktif");
                }
                this.classList.add("aktif");
                secilentarih.value = this.getAttribute("data-tarih");
                saatguncelle();
                secimyaziguncelle();
            });
        }

        for (var s = 0; s < saatbutonlari.length; s++) {
            saatbutonlari[s].addEventListener("click", function () {
                if (this.disabled) {
                    return;
                }
                for (var y = 0; y < saatbutonlari.length; y++) {
                    saatbutonlari[y].classList.remove("aktif");
                }
                this.classList.add("aktif");
                secilensaat.value = this.getAttribute("data-saat");
                formhata.hidden = true;
                secimyaziguncelle();
            });
        }

        if (kullanici) {
            document.getElementById("adsoyad").value = kullanici.adsoyad;
            document.getElementById("eposta").value = kullanici.eposta;
        }

        randevuform.addEventListener("submit", function (olay) {
            olay.preventDefault();

            if (!kullanici) {
                formhata.textContent = "Randevu almak için önce giriş yapmalısınız.";
                formhata.hidden = false;
                return;
            }

            if (secilentarih.value == "" || secilensaat.value == "") {
                formhata.textContent = "Lütfen bir saat seçin.";
                formhata.hidden = false;
                return;
            }

            var tcdeger = document.getElementById("tcno").value.trim();
            if (tcdeger.length != 11 || isNaN(tcdeger)) {
                formhata.textContent = "T.C. Kimlik No 11 rakamdan oluşmalıdır.";
                formhata.hidden = false;
                return;
            }

            if (saatdolumu(secilentarih.value, secilensaat.value)) {
                formhata.textContent = "Seçilen saat dolu, lütfen başka bir saat seçin.";
                formhata.hidden = false;
                saatguncelle();
                return;
            }

            var randevukodu = "";
            var kodvar = true;
            while (kodvar) {
                randevukodu = "KRP-" + (Math.floor(Math.random() * 9000) + 1000);
                kodvar = false;
                for (var i = 0; i < randevular.length; i++) {
                    if (randevular[i].kod == randevukodu) {
                        kodvar = true;
                    }
                }
            }
            var yenirandevu = {
                kod: randevukodu,
                doktorid: secilendoktor.id,
                doktor: secilendoktor.unvan + " " + secilendoktor.adsoyad,
                sube: secilendoktor.sube,
                birim: secilendoktor.birim,
                tarih: secilentarih.value,
                saat: secilensaat.value,
                adsoyad: document.getElementById("adsoyad").value.trim(),
                tcno: tcdeger,
                telefon: document.getElementById("telefon").value.trim(),
                eposta: document.getElementById("eposta").value.trim(),
                hesap: kullanici.eposta
            };

            randevular.push(yenirandevu);
            localStorage.setItem("randevular", JSON.stringify(randevular));
            window.location.href = "ozet.html?kod=" + randevukodu;
        });
    }
}

var ozetfis = document.getElementById("ozetfis");
if (ozetfis) {
    var ozetparam = new URLSearchParams(window.location.search);
    var aranankod = ozetparam.get("kod");
    var bulunan = null;

    for (var i = 0; i < randevular.length; i++) {
        if (randevular[i].kod == aranankod) {
            bulunan = randevular[i];
            break;
        }
    }

    if (bulunan == null) {
        window.location.href = "doktorlar.html";
    } else {
        document.getElementById("fisustkod").textContent = bulunan.kod;
        document.getElementById("fiskod").textContent = bulunan.kod;
        document.getElementById("fissube").textContent = bulunan.sube;
        document.getElementById("fisbirim").textContent = bulunan.birim;
        document.getElementById("fisdoktor").textContent = bulunan.doktor;
        document.getElementById("fistarihsaat").textContent = bulunan.tarih + " - " + bulunan.saat;
        document.getElementById("fisadsoyad").textContent = bulunan.adsoyad;
        document.getElementById("fistcno").textContent = bulunan.tcno;
        document.getElementById("fistelefon").textContent = bulunan.telefon;
        document.getElementById("fiseposta").textContent = bulunan.eposta;
    }
}

var profilsayfa = document.getElementById("profilsayfa");
if (profilsayfa) {
    if (!kullanici) {
        window.location.href = "girisyap.html";
    } else {
        document.getElementById("profilavatar").textContent = basharfuret(kullanici.adsoyad);
        document.getElementById("profilad").textContent = kullanici.adsoyad;
        document.getElementById("profileposta").textContent = kullanici.eposta;
        document.getElementById("profilcikis").addEventListener("click", cikissor);

        function profilrandevuyaz() {
            var liste = document.getElementById("profilrandevular");
            var boskutu = document.getElementById("profilbos");
            var sayigoster = document.getElementById("profilsayi");
            var kullanicieposta = kullanici.eposta.toLowerCase();
            var benimrandevularim = [];

            for (var i = 0; i < randevular.length; i++) {
                if ((randevular[i].hesap || randevular[i].eposta).toLowerCase() == kullanicieposta) {
                    benimrandevularim.push(randevular[i]);
                }
            }

            sayigoster.textContent = benimrandevularim.length;
            liste.innerHTML = "";

            if (benimrandevularim.length == 0) {
                boskutu.hidden = false;
                return;
            }

            boskutu.hidden = true;
            for (var i = 0; i < benimrandevularim.length; i++) {
                var r = benimrandevularim[i];
                var kart = document.createElement("article");
                kart.className = "randevukarti";

                var ust = document.createElement("div");
                ust.className = "randevuust";
                var kodspan = document.createElement("span");
                kodspan.textContent = r.kod;
                var tarihstrong = document.createElement("strong");
                tarihstrong.textContent = r.tarih + " - " + r.saat;
                ust.appendChild(kodspan);
                ust.appendChild(tarihstrong);

                var baslik = document.createElement("h3");
                baslik.textContent = r.doktor;

                var bilgi = document.createElement("p");
                bilgi.textContent = r.sube + " / " + r.birim;

                var iptalbtn = document.createElement("button");
                iptalbtn.type = "button";
                iptalbtn.className = "iptalbuton";
                iptalbtn.textContent = "Randevuyu İptal Et";
                iptalbtn.setAttribute("data-kod", r.kod);
                iptalbtn.addEventListener("click", function () {
                    var silinecekkod = this.getAttribute("data-kod");
                    var yeniliste = [];
                    for (var k = 0; k < randevular.length; k++) {
                        if (randevular[k].kod == silinecekkod && (randevular[k].hesap || randevular[k].eposta).toLowerCase() == kullanicieposta) {
                            continue;
                        }
                        yeniliste.push(randevular[k]);
                    }
                    randevular = yeniliste;
                    localStorage.setItem("randevular", JSON.stringify(randevular));

                    // jQuery uygulaması 2: iptal edilen randevu kartını kayarak kapat
                    this.disabled = true;
                    $(this).closest(".randevukarti").slideUp(300, profilrandevuyaz);
                });

                kart.appendChild(ust);
                kart.appendChild(baslik);
                kart.appendChild(bilgi);
                kart.appendChild(iptalbtn);
                liste.appendChild(kart);
            }
        }

        profilrandevuyaz();
    }
}
