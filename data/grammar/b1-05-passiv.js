DE.addLesson({
  id: "b1-05-passiv",
  level: "B1",
  title: "Edilgen Çatı: Passiv",
  titleDe: "Das Vorgangspassiv",
  summary: "„Tamir ediliyor, ödendi, gönderildi“: werden + Partizip II ile işi yapanı değil, yapılan işi öne çıkar.",
  minutes: 16,
  sections: [
    { k: "p", t: "Türkçede „Araba tamir **ediliyor**“, „Fatura **ödendi**“ deriz: fiile -il / -in eki gelir ve işi kimin yaptığı önemini kaybeder. Almancada bunun adı **Passiv**'dir (edilgen çatı). Ek yok; onun yerine yardımcı fiil [[werden]] ve fiilin Partizip II hali kullanılır. Partizip II'yi Perfekt'ten zaten tanıyorsun: [[gemacht]], [[geschrieben]], [[repariert]]." },
    { k: "rule", t: "Kalıp: **werden (çekimli, 2. sırada) + … + Partizip II (en sonda)** → [[Das Auto wird repariert.]]" },
    { k: "h", t: "Aktiften Passiv'e" },
    { k: "p", t: "Aktif cümledeki Akkusativ nesnesi, Passiv cümlenin öznesi (Nominativ) olur: [[Der Techniker repariert den Drucker.]] → [[Der Drucker wird repariert.]] Dikkat: [[den Drucker]] artık [[der Drucker]] oldu! Fiil de yeni özneye göre çekilir: [[Die Drucker werden repariert.]]" },
    { k: "h", t: "Üç zaman" },
    { k: "table", h: ["Zaman", "Kalıp", "Örnek", "Türkçe"], r: [
      ["Präsens", "**wird** + Partizip II", "[[Die E-Mail wird geschrieben.]]", "E-posta yazılıyor."],
      ["Präteritum", "**wurde** + Partizip II", "[[Die E-Mail wurde geschrieben.]]", "E-posta yazıldı."],
      ["Perfekt", "**ist** + Partizip II + **worden**", "[[Die E-Mail ist geschrieben worden.]]", "E-posta yazıldı."]
    ] },
    { k: "table", h: ["Zamir", "Präsens", "Präteritum"], r: [
      ["ich", "[[werde]]", "[[wurde]]"],
      ["du", "[[wirst]]", "[[wurdest]]"],
      ["er / sie / es", "[[wird]]", "[[wurde]]"],
      ["wir", "[[werden]]", "[[wurden]]"],
      ["ihr", "[[werdet]]", "[[wurdet]]"],
      ["sie / Sie", "[[werden]]", "[[wurden]]"]
    ] },
    { k: "warn", t: "Passiv Perfekt'te [[worden]] kullanılır, „geworden“ değil: [[Das Paket ist geliefert worden.]] ✔ — „ist geliefert geworden“ ✘. Bir de şunu karıştırma: werden + **mastar** gelecek zamandır ([[Ich werde morgen arbeiten.]]), werden + **Partizip II** ise Passiv'dir ([[Das Büro wird morgen geputzt.]])." },
    { k: "h", t: "İşi yapan kim? von / durch" },
    { k: "p", t: "Çoğu Passiv cümlede yapan söylenmez. Söylemek istersen: kişi ya da kurum için **von + Dativ** (Türkçedeki „tarafından“): [[Der Vertrag wird vom Chef unterschrieben.]] Araç, sebep ya da doğa olayı için **durch + Akkusativ**: [[Das Haus wurde durch ein Feuer zerstört.]]" },
    { k: "tip", t: "Ne zaman Passiv? İşi yapan bilinmiyorsa, önemsizse ya da zaten belliyse: süreç anlatımı, resmi yazılar, haberler, tabelalar. Konuşurken aynı şeyi çoğu zaman [[man]] ile söylersin: [[Man spricht hier Deutsch.]] = [[Hier wird Deutsch gesprochen.]] Türkçedeki „Burada Almanca konuşulur“ ikisinin de karşılığıdır." },
    { k: "ex", items: [
      ["Das Büro wird jeden Abend geputzt.", "Ofis her akşam temizleniyor."],
      ["Die Pakete werden morgen geliefert.", "Paketler yarın teslim ediliyor."],
      ["Der Termin wurde auf Montag verschoben.", "Randevu pazartesiye ertelendi."],
      ["Ich wurde leider nicht informiert.", "Maalesef bana haber verilmedi."],
      ["Die Rechnung ist schon bezahlt worden.", "Fatura çoktan ödendi."],
      ["Der Bahnhof wurde 1905 gebaut.", "Gar 1905'te yapıldı."],
      ["Zwei Personen wurden bei dem Unfall verletzt.", "Kazada iki kişi yaralandı."]
    ] },
    { k: "dialog", lines: [
      ["Burak", "Entschuldigung, wann wird mein Antrag bearbeitet?", "Affedersiniz, başvurum ne zaman işleme alınacak?"],
      ["Beamtin", "Ihr Antrag wurde gestern geprüft. Der Brief wird heute noch abgeschickt.", "Başvurunuz dün incelendi. Mektup bugün içinde gönderiliyor."],
      ["Burak", "Und wurde meine Adresse schon geändert?", "Peki adresim değiştirildi mi?"],
      ["Beamtin", "Ja, sie ist letzte Woche geändert worden.", "Evet, geçen hafta değiştirildi."],
      ["Burak", "Super, vielen Dank!", "Harika, çok teşekkürler!"]
    ] }
  ],
  listening: {
    dictation: [
      ["Das Büro wird jeden Abend geputzt.", "Ofis her akşam temizleniyor."],
      ["Die Rechnung wurde schon bezahlt.", "Fatura çoktan ödendi."],
      ["Der Termin ist verschoben worden.", "Randevu ertelendi."],
      ["Hier wird nicht geraucht.", "Burada sigara içilmez."]
    ],
    dialog: {
      lines: [
        ["Lena", "Burak, weißt du, wann der Drucker repariert wird?", "Burak, yazıcının ne zaman tamir edileceğini biliyor musun?"],
        ["Burak", "Der Techniker wurde schon angerufen. Er kommt morgen um zehn.", "Teknisyen arandı bile. Yarın saat onda geliyor."],
        ["Lena", "Gut. Und ist die neue Software schon installiert worden?", "Güzel. Peki yeni yazılım kuruldu mu?"],
        ["Burak", "Nein, noch nicht. Sie wird erst am Freitag installiert.", "Hayır, henüz değil. Ancak cuma günü kurulacak."]
      ],
      qs: [
        { q: "Teknisyen ne zaman geliyor?", o: ["Yarın saat onda", "Bugün öğleden sonra", "Cuma günü"], a: 0 },
        { q: "Yeni yazılımın durumu ne?", o: ["Dün kuruldu", "Kurulmayacak", "Cuma günü kurulacak"], a: 2 }
      ]
    }
  },
  speaking: {
    repeat: [
      ["Das Paket wird morgen geliefert.", "Paket yarın teslim ediliyor."],
      ["Die E-Mail wurde gestern geschickt.", "E-posta dün gönderildi."],
      ["Ich bin nicht informiert worden.", "Bana haber verilmedi."],
      ["Der Vertrag wird vom Chef unterschrieben.", "Sözleşme şef tarafından imzalanıyor."]
    ],
    task: { prompt: "Bir şirkete sipariş geldiğinde sırayla neler yapılır? Üç dört Passiv cümleyle anlat.", sample: "Zuerst wird die Bestellung geprüft. Dann wird die Ware verpackt. Danach wird das Paket zur Post gebracht. Am Ende wird die Rechnung verschickt." }
  },
  writing: {
    translate: [
      ["Araba tamir ediliyor.", "Das Auto wird repariert."],
      ["Fatura dün ödendi.", "Die Rechnung wurde gestern bezahlt.", "Die Rechnung ist gestern bezahlt worden.", "Gestern wurde die Rechnung bezahlt."],
      ["Burada Almanca konuşulur.", "Hier wird Deutsch gesprochen.", "Hier spricht man Deutsch.", "Man spricht hier Deutsch."],
      ["E-posta şef tarafından yazıldı.", "Die E-Mail wurde vom Chef geschrieben.", "Die E-Mail ist vom Chef geschrieben worden.", "Die E-Mail wurde von dem Chef geschrieben."]
    ],
    task: { prompt: "Dün ofiste neler yapıldı? Präteritum Passiv (wurde / wurden) ile üç cümle yaz.", sample: "Gestern wurde das Büro geputzt. Die neuen Computer wurden installiert. Am Nachmittag wurden alle Kunden informiert.", keys: ["wurde", "gestern"] }
  },
  questions: [
    { t: "mc", q: "Das Paket ___ morgen geliefert.", o: ["wird", "werdet", "hat", "worden"], a: 0, e: "das Paket = es → wird + Partizip II." },
    { t: "mc", q: "Die Rechnung ___ gestern bezahlt.", o: ["wird", "wurde", "werden", "hatte"], a: 1, e: "„gestern“ geçmişi gösterir: Präteritum Passiv → wurde." },
    { t: "mc", q: "Der Vertrag ist schon unterschrieben ___.", o: ["geworden", "werden", "worden", "wurde"], a: 2, e: "Passiv Perfekt: ist + Partizip II + worden." },
    { t: "mc", q: "Die E-Mail wurde ___ Chef geschrieben.", o: ["durch", "bei", "aus", "vom"], a: 3, e: "İşi yapan kişi von + Dativ ile söylenir: von dem = vom." },
    { t: "mc", q: "„Man spricht hier Deutsch.“ cümlesinin Passiv karşılığı hangisi?", o: ["Hier ist Deutsch sprechen.", "Hier wird Deutsch gesprochen.", "Hier wird Deutsch sprechen.", "Hier hat Deutsch gesprochen."], a: 1, e: "Passiv = werden + Partizip II (gesprochen)." },
    { t: "mc", q: "Hangi cümle Passiv'dir?", o: ["Ich werde morgen arbeiten.", "Er wird Arzt.", "Das Auto wird repariert.", "Wir werden müde."], a: 2, e: "Yalnızca bu cümlede werden + Partizip II var; diğerleri gelecek zaman ya da „olmak“ anlamında." },
    { t: "fill", q: "Die Tür ___ um 8 Uhr geöffnet. (werden, Präsens)", a: ["wird"], e: "die Tür = sie (tekil) → wird." },
    { t: "fill", q: "Die Kollegen ___ gestern informiert. (werden, Präteritum)", a: ["wurden"], e: "Çoğul özne → wurden." },
    { t: "fill", q: "Der Brief ist gestern geschickt ___. (Passiv Perfekt)", a: ["worden"], e: "Passiv Perfekt'te „geworden“ değil „worden“ kullanılır." },
    { t: "fill", q: "Das Formular wird von der Chefin ___. (unterschreiben)", a: ["unterschrieben"], e: "Passiv'de asıl fiil Partizip II olur: unterschrieben." },
    { t: "tf", q: "Passiv Perfekt „geworden“ ile kurulur: „Das Auto ist repariert geworden.“", a: false, e: "Doğrusu „worden“: Das Auto ist repariert worden." },
    { t: "tf", q: "İşi yapan kişi bilinmiyorsa ya da önemli değilse Passiv cümlede hiç söylenmeyebilir.", a: true, e: "Passiv'in asıl amacı zaten yapılan işi öne çıkarmaktır." },
    { t: "tf", q: "„Der Drucker wurde vom Techniker repariert.“ cümlesi doğrudur.", a: true, e: "wurde + Partizip II; yapan kişi von + Dativ (vom Techniker)." },
    { t: "order", a: "Der Vertrag ist schon unterschrieben worden.", tr: "Sözleşme çoktan imzalandı.", e: "Passiv Perfekt: ist … Partizip II + worden (en sonda)." },
    { t: "order", a: "Wann wird das Paket geliefert?", tr: "Paket ne zaman teslim edilecek?", e: "Soru kelimesi + werden + özne + Partizip II." },
    { t: "match", p: [["Präsens", "wird gebaut"], ["Präteritum", "wurde gebaut"], ["Perfekt", "ist gebaut worden"], ["Aktiv", "man baut"]], e: "Passiv'in üç zamanı ve man ile aktif karşılığı." }
  ]
});
