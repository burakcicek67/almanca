DE.addLesson({
  id: "c1-01-nominalstil",
  level: "C1",
  title: "İleri Nominalstil: Cümleyi İsme Çevirmek",
  titleDe: "Nominalstil für Fortgeschrittene",
  summary: "Resmi yazıların dili: yan cümle yerine isim öbeği kur, okurken de kolayca çöz.",
  minutes: 18,
  sections: [
    { k: "p", t: "Türkçede „Toplantı ertelendiği için…“ yerine resmi yazıda „Toplantının ertelenmesi nedeniyle…“ deriz. Fiili isme çeviririz. Almanca resmi yazılar, raporlar ve gazeteler de tam bunu yapar: [[weil die Sitzung verschoben wurde]] → [[aufgrund der Verschiebung der Sitzung]]. Buna **Nominalstil** (isim üslubu) denir. Türkçeden tanıdığın bir mantık, yani korkmana gerek yok." },
    { k: "h", t: "Yan cümle → isim öbeği" },
    { k: "table", h: ["Fiilli anlatım (Verbalstil)", "İsimli anlatım (Nominalstil)", "Türkçe"], r: [
      ["[[weil die Sitzung verschoben wurde]]", "[[aufgrund der Verschiebung der Sitzung]]", "toplantının ertelenmesi nedeniyle"],
      ["[[obwohl die Kosten hoch sind]]", "[[trotz der hohen Kosten]]", "yüksek maliyetlere rağmen"],
      ["[[nachdem der Vertrag unterschrieben worden ist]]", "[[nach Unterzeichnung des Vertrags]]", "sözleşmenin imzalanmasından sonra"],
      ["[[um die Kunden zu informieren]]", "[[zur Information der Kunden]]", "müşterilerin bilgilendirilmesi için"],
      ["[[wenn Sie Fragen haben]]", "[[bei Fragen]]", "sorularınız olması halinde"]
    ] },
    { k: "rule", t: "Üç adım: **1)** Fiili isme çevir (prüfen → die Prüfung). **2)** Bağlacı edata çevir (weil → aufgrund). **3)** Özne ve nesneyi ismin arkasına bağla: nesne → **Genitiv**, işi yapan → **durch + Akkusativ**." },
    { k: "table", h: ["Cümlede ne vardı?", "Nominalstil'de ne olur?", "Örnek"], r: [
      ["Nesne (Akkusativ)", "Genitiv", "[[Man prüft den Antrag.]] → [[die Prüfung des Antrags]]"],
      ["İşi yapan (nesne de varsa)", "durch + Akkusativ", "[[Die Behörde prüft den Antrag.]] → [[die Prüfung des Antrags durch die Behörde]]"],
      ["Özne (nesne yoksa)", "Genitiv", "[[Die Preise steigen.]] → [[der Anstieg der Preise]]"],
      ["Kişi zamiri", "iyelik sözcüğü", "[[Er kommt an.]] → [[seine Ankunft]]"],
      ["Edatlı nesne", "edat aynen kalır", "[[Wir hoffen auf eine Lösung.]] → [[unsere Hoffnung auf eine Lösung]]"],
      ["Zarf", "sıfat (ek alır)", "[[Die Kosten steigen stark.]] → [[der starke Anstieg der Kosten]]"]
    ] },
    { k: "tip", t: "Türkçeyle birebir örtüşüyor: „başvuru**nun** kurum **tarafından** incelenmesi“ = [[die Prüfung des Antrags durch die Behörde]]. Türkçedeki **-in/-nin** eki Almancada Genitiv, **tarafından** ise [[durch]] olur. Tek fark sıra: Almancada ana isim başta, ekleri arkada." },
    { k: "h", t: "Hangi bağlaç hangi edata dönüşür?" },
    { k: "table", h: ["Bağlaç", "Edat", "Örnek"], r: [
      ["weil, da", "**aufgrund**, wegen + Genitiv", "[[aufgrund eines technischen Fehlers]]"],
      ["weil (bir olayın sonucu)", "**infolge** + Genitiv", "[[infolge des Streiks]]"],
      ["weil … fehlt", "**mangels** + Genitiv", "[[mangels Erfahrung]]"],
      ["obwohl", "**trotz** + Genitiv", "[[trotz des schlechten Wetters]]"],
      ["wenn, falls", "**bei** + Dativ", "[[bei Regen]]"],
      ["nachdem", "**nach** + Dativ", "[[nach Eingang Ihrer Zahlung]]"],
      ["bevor", "**vor** + Dativ", "[[vor Beginn der Schulung]]"],
      ["um … zu, damit", "**zur / zum**, **zwecks** + Genitiv", "[[zur Verbesserung der Qualität]] · [[zwecks Terminvereinbarung]]"],
      ["indem", "durch + Akkusativ, **mittels** + Genitiv", "[[mittels einer Online-Umfrage]]"]
    ] },
    { k: "ex", items: [
      ["Aufgrund eines technischen Fehlers verzögert sich die Lieferung.", "Teknik bir hata nedeniyle teslimat gecikiyor."],
      ["Nach Eingang Ihrer Zahlung versenden wir die Ware umgehend.", "Ödemeniz ulaştıktan sonra ürünü hemen gönderiyoruz."],
      ["Trotz intensiver Bemühungen konnte keine Einigung erzielt werden.", "Yoğun çabalara rağmen anlaşma sağlanamadı."],
      ["Bei Nichteinhaltung der Frist wird eine Mahngebühr erhoben.", "Süreye uyulmaması halinde gecikme ücreti alınır."],
      ["Zur Vermeidung von Missverständnissen bitten wir um schriftliche Bestätigung.", "Yanlış anlamaları önlemek için yazılı onay rica ediyoruz."],
      ["Mangels ausreichender Beteiligung wurde die Veranstaltung abgesagt.", "Yeterli katılım olmadığı için etkinlik iptal edildi."]
    ] },
    { k: "h", t: "Ters yön: ağır bir cümleyi çözmek" },
    { k: "p", t: "Resmi bir mektupta uzun bir isim öbeği gördüğünde tersini yap: edatı bağlaca, ismi fiile çevir, Genitiv'i özne ya da nesne yap. Örnek: [[Infolge des Anstiegs der Mietpreise ziehen viele Familien ins Umland.]] → [[Weil die Mietpreise gestiegen sind, ziehen viele Familien ins Umland.]] Anlam aynı; ikincisi sadece daha rahat okunur. Kendi kendine „Kim ne yapıyor?“ diye sor, cümle hemen açılır." },
    { k: "warn", t: "Üç tipik hata: **1)** Nesneyi Akkusativ bırakmak: „die Prüfung den Antrag“ ✘ → [[die Prüfung des Antrags]] ✔. **2)** Genitiv zinciri kurmak: üç-dört ismi arka arkaya dizersen Almanlar bile anlamaz; en fazla iki Genitiv yeter, gerisini yan cümleyle söyle. **3)** Konuşurken Nominalstil kullanmak: Kahve molasında „Aufgrund meiner Müdigkeit…“ dersen kulağa robot gibi gelir; orada [[Ich bin müde, deshalb gehe ich nach Hause.]] demek yeterli." },
    { k: "table", h: ["Nerede?", "Hangi üslup?", "Örnek"], r: [
      ["Resmi yazı, sözleşme, kurum mektubu", "Nominalstil", "[[Nach Prüfung Ihrer Unterlagen melden wir uns bei Ihnen.]]"],
      ["Rapor, sunum slaytı, haber başlığı", "Nominalstil", "[[Anstieg der Arbeitslosigkeit im Januar]]"],
      ["İş e-postası (nazik ama akıcı)", "karışık", "[[Bei Rückfragen können Sie mich gern anrufen.]]"],
      ["Sohbet, arkadaşa mesaj", "Verbalstil", "[[Wenn du Fragen hast, ruf mich einfach an.]]"]
    ] },
    { k: "dialog", lines: [
      ["Burak", "Frau Schmidt, ich habe geschrieben: „Weil die Software umgestellt wurde, gab es Verzögerungen.“ Passt das für den Bericht?", "Bayan Schmidt, şöyle yazdım: „Yazılım değiştirildiği için gecikmeler oldu.“ Rapor için uygun mu?"],
      ["Frau Schmidt", "Inhaltlich ja. Im Bericht klingt aber „Aufgrund der Umstellung der Software kam es zu Verzögerungen“ sachlicher.", "İçerik olarak evet. Ama raporda „Yazılımın değiştirilmesi nedeniyle gecikmeler yaşandı“ daha nesnel durur."],
      ["Burak", "Verstehe. Und „um die Kosten zu senken“ wird dann zu „zur Senkung der Kosten“?", "Anladım. O zaman „maliyetleri düşürmek için“ de „maliyetlerin düşürülmesi için“ mi oluyor?"],
      ["Frau Schmidt", "Genau. Aber übertreiben Sie es nicht: Nach drei Nomen hintereinander versteht niemand mehr etwas.", "Aynen. Ama abartmayın: Arka arkaya üç isimden sonra kimse bir şey anlamaz."],
      ["Burak", "Dann schreibe ich die Zusammenfassung im Nominalstil und erkläre die Details in normalen Sätzen.", "O halde özeti Nominalstil ile yazıp ayrıntıları normal cümlelerle anlatırım."]
    ] }
  ],
  listening: {
    dictation: [
      ["Nach Prüfung der Unterlagen melden wir uns bei Ihnen.", "Belgeler incelendikten sonra size dönüş yapacağız."],
      ["Trotz der hohen Kosten wurde das Projekt genehmigt.", "Yüksek maliyetlere rağmen proje onaylandı."],
      ["Bei Rückfragen stehe ich Ihnen gern zur Verfügung.", "Sorularınız olursa memnuniyetle yardımcı olurum."],
      ["Aufgrund eines Streiks fallen heute viele Züge aus.", "Grev nedeniyle bugün birçok tren iptal."]
    ],
    dialog: {
      lines: [
        ["Frau Schmidt", "Herr Kaya, was steht in dem Schreiben vom Vermieter?", "Bay Kaya, ev sahibinden gelen yazıda ne yazıyor?"],
        ["Herr Kaya", "Wegen der Sanierung des Treppenhauses ist der Aufzug ab Montag außer Betrieb.", "Merdiven boşluğunun yenilenmesi nedeniyle asansör pazartesiden itibaren çalışmayacakmış."],
        ["Frau Schmidt", "Und wie lange dauert das?", "Peki ne kadar sürecek?"],
        ["Herr Kaya", "Bis zum Abschluss der Arbeiten, voraussichtlich drei Wochen.", "Çalışmalar bitene kadar, tahminen üç hafta."],
        ["Frau Schmidt", "Drei Wochen ohne Aufzug? Ich wohne im fünften Stock!", "Asansörsüz üç hafta mı? Ben beşinci katta oturuyorum!"],
        ["Herr Kaya", "Bei Fragen sollen wir uns an die Hausverwaltung wenden.", "Sorumuz olursa bina yönetimine başvurmamız isteniyor."]
      ],
      qs: [
        { q: "Asansör neden çalışmayacak?", o: ["Merdiven boşluğu yenilendiği için", "Elektrik kesileceği için", "Kiracılar şikâyet ettiği için"], a: 0 },
        { q: "Sorusu olan kiracılar ne yapmalı?", o: ["Ev sahibini evinde ziyaret etmeli", "Bina yönetimine başvurmalı", "Üç hafta beklemeli"], a: 1 }
      ]
    }
  },
  speaking: {
    repeat: [
      ["Zur Vermeidung von Fehlern prüfen wir alles doppelt.", "Hataları önlemek için her şeyi iki kez kontrol ediyoruz."],
      ["Nach Abschluss des Projekts erhalten Sie einen Bericht.", "Proje tamamlandıktan sonra bir rapor alacaksınız."],
      ["Aufgrund der hohen Nachfrage verlängern wir das Angebot.", "Yoğun talep nedeniyle kampanyayı uzatıyoruz."],
      ["Vor Beginn der Arbeit ist eine Einweisung erforderlich.", "İşe başlamadan önce bir bilgilendirme gereklidir."]
    ],
    task: { prompt: "Şu cümleyi yüksek sesle Nominalstil'e çevir ve aynı üslupta bir cümle daha ekle: „Weil die Kosten gestiegen sind, müssen wir das Budget anpassen.“", sample: "Aufgrund des Anstiegs der Kosten müssen wir das Budget anpassen. Nach Prüfung aller Zahlen informieren wir die Geschäftsleitung." }
  },
  writing: {
    translate: [
      ["Grev nedeniyle tren iptal oluyor. (aufgrund)", "Aufgrund des Streiks fällt der Zug aus.", "Der Zug fällt aufgrund des Streiks aus."],
      ["Yağmura rağmen etkinlik yapılıyor. (trotz; stattfinden)", "Trotz des Regens findet die Veranstaltung statt.", "Die Veranstaltung findet trotz des Regens statt."],
      ["Sözleşmenin imzalanmasından sonra anahtarı alırsınız. (nach + isim; erhalten)", "Nach Unterzeichnung des Vertrags erhalten Sie den Schlüssel.", "Nach der Unterzeichnung des Vertrags erhalten Sie den Schlüssel.", "Nach Unterzeichnung des Vertrages erhalten Sie den Schlüssel.", "Nach der Unterzeichnung des Vertrages erhalten Sie den Schlüssel."],
      ["Sorularınız olursa beni arayabilirsiniz. (bei)", "Bei Fragen können Sie mich anrufen.", "Bei Rückfragen können Sie mich anrufen.", "Sie können mich bei Fragen anrufen."]
    ],
    task: { prompt: "Müşteriye kısa ve resmi bir e-posta yaz: Teknik bir hata nedeniyle teslimat gecikiyor; hata giderildikten sonra ürün hemen gönderilecek. En az iki Nominalstil yapısı kullan (aufgrund, nach, bei …).", sample: "Sehr geehrte Frau Schmidt, aufgrund eines technischen Fehlers verzögert sich die Lieferung Ihrer Bestellung leider. Nach Behebung des Fehlers versenden wir die Ware umgehend. Bei Rückfragen stehen wir Ihnen gern zur Verfügung. Mit freundlichen Grüßen, Burak Kaya", keys: ["aufgrund", "nach", "lieferung"] }
  },
  questions: [
    { t: "mc", q: "„weil die Preise gestiegen sind“ cümleciğinin Nominalstil karşılığı hangisi?", o: ["aufgrund des Anstiegs der Preise", "trotz des Anstiegs der Preise", "nach dem Anstieg die Preise", "zum Anstieg der Preise"], a: 0, e: "weil → aufgrund; özne „die Preise“ Genitiv olur: des Anstiegs der Preise." },
    { t: "mc", q: "___ des schlechten Wetters fand das Sommerfest statt.", o: ["Infolge", "Trotz", "Zwecks", "Mittels"], a: 1, e: "Kötü havaya rağmen yapıldı: obwohl → trotz." },
    { t: "mc", q: "„Die Behörde prüft den Antrag.“ cümlesinin Nominalstil karşılığı hangisi?", o: ["die Prüfung der Behörde durch den Antrag", "die Prüfung den Antrag von der Behörde", "die Prüfung des Antrags durch die Behörde", "das Prüfen die Behörde des Antrags"], a: 2, e: "Nesne Genitiv olur (des Antrags), işi yapan durch + Akkusativ ile gelir." },
    { t: "mc", q: "„um die Qualität zu verbessern“ = ?", o: ["bei Verbesserung der Qualität", "trotz Verbesserung der Qualität", "nach Verbesserung der Qualität", "zur Verbesserung der Qualität"], a: 3, e: "Amaç bildiren um … zu, Nominalstil'de zur/zum + isim olur." },
    { t: "mc", q: "„Bei Nichtgefallen erhalten Sie Ihr Geld zurück.“ cümlesinde „bei Nichtgefallen“ ne demek?", o: ["Beğenmediğiniz için", "Beğenmezseniz", "Beğenmenize rağmen", "Beğendikten sonra"], a: 1, e: "bei + isim bir koşul anlatır: wenn/falls." },
    { t: "mc", q: "Nominalstil hangi ortamda en az uygundur?", o: ["İş arkadaşınla kahve molası sohbeti", "Yıllık faaliyet raporu", "Resmi kurum yazısı", "Gazete haber başlığı"], a: 0, e: "Günlük konuşmada Nominalstil ağır ve soğuk kaçar; orada fiilli cümle kurulur." },
    { t: "fill", q: "___ Eingang Ihrer Zahlung versenden wir die Ware. (nachdem → edat)", a: ["Nach"], e: "nachdem bağlacının edat karşılığı nach + Dativ'tir." },
    { t: "fill", q: "Die Kosten steigen stark. → der ___ Anstieg der Kosten (stark)", a: ["starke"], e: "Zarf sıfata dönüşür ve ek alır: der starke Anstieg." },
    { t: "fill", q: "Die Firma entlässt 200 Mitarbeiter. → die ___ von 200 Mitarbeitern durch die Firma (entlassen → isim)", a: ["Entlassung"], e: "entlassen fiilinin ismi die Entlassung'dur." },
    { t: "fill", q: "Der Antrag wird geprüft. → die Prüfung ___ Antrags (artikel)", a: ["des"], e: "Nesne Genitiv olur: des Antrags." },
    { t: "tf", q: "Nominalstil'de fiilli cümledeki Akkusativ nesne genellikle Genitiv'e dönüşür.", a: true, e: "den Antrag prüfen → die Prüfung des Antrags." },
    { t: "tf", q: "„trotz“ edatı, „weil“ bağlacının isimli karşılığıdır.", a: false, e: "trotz = obwohl (rağmen); weil'in karşılığı aufgrund veya wegen'dir." },
    { t: "tf", q: "„Zur Klärung der Frage rufe ich Sie morgen an“ cümlesi doğrudur.", a: true, e: "um die Frage zu klären → zur Klärung der Frage; ardından fiil ikinci sırada." },
    { t: "order", a: "Nach Prüfung der Unterlagen melden wir uns.", tr: "Belgeler incelendikten sonra dönüş yapacağız.", alt: ["Wir melden uns nach Prüfung der Unterlagen."], e: "Edat öbeği başta, ardından fiil ikinci sırada." },
    { t: "order", a: "Trotz der Verspätung erreichten wir den Anschlusszug.", tr: "Gecikmeye rağmen aktarma trenine yetiştik.", alt: ["Wir erreichten den Anschlusszug trotz der Verspätung.", "Wir erreichten trotz der Verspätung den Anschlusszug."], e: "trotz + Genitiv; öbek başta ise fiil hemen arkasından gelir." },
    { t: "match", p: [["weil", "aufgrund"], ["obwohl", "trotz"], ["nachdem", "nach"], ["bevor", "vor"]], e: "Her bağlacın Nominalstil'de bir edat karşılığı vardır." }
  ]
});
