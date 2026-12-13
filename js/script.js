var subesecim = document.getElementById("subesecim");
var birimsecim = document.getElementById("birimsecim");
var aramakutusu = document.getElementById("aramakutusu");
var sonucbilgi = document.getElementById("sonucbilgi");
var bosmesaj = document.getElementById("bosmesaj");
var doktorkartlari = document.querySelectorAll(".doktorkarti");

// doktor kartlarini sube, birim ve arama metnine gore filtrele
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

if (subesecim && birimsecim && aramakutusu) {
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

// tarih saat secimi, dolu saat kontrolu ve form dogrulama
var randevuform = document.getElementById("randevuform");

if (randevuform) {
    var randevupanel = document.getElementById("randevupanel");
    var gunkutulari = document.querySelectorAll(".gunkutu");
    var saatbutonlari = document.querySelectorAll(".saatbuton");
    var secilentarih = document.getElementById("secilentarih");
    var secilensaat = document.getElementById("secilensaat");
    var secimbilgi = document.getElementById("secimbilgi");
    var formhata = document.getElementById("formhata");
    var tcno = document.getElementById("tcno");

    var alinanmetin = "";
    if (randevupanel) {
        alinanmetin = randevupanel.getAttribute("data-alinanlar");
    }
    var dolular = [];
    if (alinanmetin != "") {
        dolular = alinanmetin.split(",");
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
            var sabitdolu = (buton.getAttribute("data-sabitdolu") == "1");
            var aranan = secilentarih.value + "|" + buton.getAttribute("data-saat");
            var kayitdolu = (dolular.indexOf(aranan) != -1);

            if (sabitdolu || kayitdolu) {
                buton.disabled = true;
                buton.classList.remove("aktif");
                if (secilensaat.value == buton.getAttribute("data-saat")) {
                    secilensaat.value = "";
                }
            } else {
                buton.disabled = false;
            }
        }
    }

    for (var g = 0; g < gunkutulari.length; g++) {
        gunkutulari[g].addEventListener("click", function () {
            for (var x = 0; x < gunkutulari.length; x++) {
                gunkutulari[x].classList.remove("aktif");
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

    randevuform.addEventListener("submit", function (olay) {
        if (secilentarih.value == "" || secilensaat.value == "") {
            olay.preventDefault();
            formhata.textContent = "Lütfen bir saat seçin.";
            formhata.hidden = false;
            return;
        }

        var tcdeger = tcno.value.trim();
        if (tcdeger.length != 11 || isNaN(tcdeger)) {
            olay.preventDefault();
            formhata.textContent = "T.C. Kimlik No 11 rakamdan oluşmalıdır.";
            formhata.hidden = false;
        }
    });
}
