// oturum ve localStorage verilerini oku
var kullanicimetin = localStorage.getItem("kullanici");
var kullanici = null;
if (kullanicimetin) {
    kullanici = JSON.parse(kullanicimetin);
}

var randevumetin = localStorage.getItem("randevular");
var randevular = [];
if (randevumetin) {
    randevular = JSON.parse(randevumetin);
}

function cikisyap(olay) {
    if (olay) {
        olay.preventDefault();
    }
    localStorage.removeItem("kullanici");
    window.location.href = "index.html";
}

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
    cikislink.addEventListener("click", cikisyap);
    ustmenu.appendChild(cikislink);
}

var girisform = document.getElementById("girisform");
if (girisform) {
    girisform.addEventListener("submit", function (olay) {
        olay.preventDefault();
        var eposta = document.getElementById("email").value.trim();
        if (eposta == "") {
            return;
        }
        var parca = eposta.split("@")[0];
        var adsoyad = parca.charAt(0).toLocaleUpperCase("tr") + parca.slice(1);
        localStorage.setItem("kullanici", JSON.stringify({
            adsoyad: adsoyad,
            eposta: eposta
        }));
        window.location.href = "index.html";
    });
}

var kayitform = document.getElementById("kayitform");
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

        localStorage.setItem("kullanici", JSON.stringify({
            adsoyad: adsoyad,
            eposta: eposta
        }));
        window.location.href = "index.html";
    });
}

var doktorlistesi = document.getElementById("doktorlistesi");
if (doktorlistesi && typeof doktorlar != "undefined") {
    var subesecim = document.getElementById("subesecim");
    var birimsecim = document.getElementById("birimsecim");
    var aramakutusu = document.getElementById("aramakutusu");
    var sonucbilgi = document.getElementById("sonucbilgi");
    var bosmesaj = document.getElementById("bosmesaj");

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

// doktor detay sayfasi: takvim, dolu saat kontrolu ve randevu kaydi
var randevuform = document.getElementById("randevuform");
if (randevuform && typeof doktorlar != "undefined") {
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
            var etiket = document.createElement("span");
            etiket.textContent = ilgiler[i].trim();
            ilgikutu.appendChild(etiket);
        }

        var gunadlari = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
        var ayadlari = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
        var gunkutulari = document.getElementById("gunkutulari");
        var secilentarih = document.getElementById("secilentarih");
        var secilensaat = document.getElementById("secilensaat");
        var secimbilgi = document.getElementById("secimbilgi");
        var formhata = document.getElementById("formhata");

        for (var i = 0; i < 5; i++) {
            var tarih = new Date();
            tarih.setDate(tarih.getDate() + i);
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
            if (i == 0) {
                gbuton.className = "gunkutu aktif";
                secilentarih.value = deger;
            }
            gbuton.setAttribute("data-tarih", deger);
            gbuton.innerHTML = "<strong>" + gunyazi + " " + ayadlari[tarih.getMonth()] + "</strong><span>" + gunadlari[tarih.getDay()] + "</span>";
            gunkutulari.appendChild(gbuton);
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

            var randevukodu = "KRP-" + (Math.floor(Math.random() * 9000) + 1000);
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
                eposta: document.getElementById("eposta").value.trim()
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
        document.getElementById("profilcikis").addEventListener("click", cikisyap);

        function profilrandevuyaz() {
            var liste = document.getElementById("profilrandevular");
            var boskutu = document.getElementById("profilbos");
            var sayigoster = document.getElementById("profilsayi");
            var kullanicieposta = kullanici.eposta.toLowerCase();
            var benimrandevularim = [];

            for (var i = 0; i < randevular.length; i++) {
                if (randevular[i].eposta.toLowerCase() == kullanicieposta) {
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
                        if (randevular[k].kod == silinecekkod && randevular[k].eposta.toLowerCase() == kullanicieposta) {
                            continue;
                        }
                        yeniliste.push(randevular[k]);
                    }
                    randevular = yeniliste;
                    localStorage.setItem("randevular", JSON.stringify(randevular));
                    profilrandevuyaz();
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
