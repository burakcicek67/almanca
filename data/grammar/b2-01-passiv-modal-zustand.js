DE.addLesson({
  id: "b2-01-passiv-modal-zustand",
  level: "B2",
  title: "Modal Fiilli Passiv ve Zustandspassiv",
  titleDe: "Passiv mit Modalverben und Zustandspassiv",
  summary: "„Yapılmalı“, „yapılmış durumda“ ve öznesiz edilgen: Passiv'in üç ileri kullanımı.",
  minutes: 16,
  sections: [
    { k: "p", t: "Türkçede „Rapor bugün yazılmalı“ deriz: fiile hem edilgen ekini (-ıl) hem de gereklilik ekini (-malı) takarız. Almancada ek yok, ama mantık aynı: üç parçayı yan yana dizersin. B1'de [[Der Bericht wird geschrieben.]] cümlesini öğrendin. Şimdi buna bir modal fiil ekliyoruz: [[Der Bericht muss geschrieben werden.]]" },
    { k: "h", t: "Modal fiille Passiv" },
    { k: "rule", t: "**Modal fiil (2. yerde, çekimli) + … + Partizip II + werden (en sonda, hep mastar)** → [[Der Bericht muss heute geschrieben werden.]]" },
    { k: "table", h: ["Durum", "Örnek", "Türkçe"], r: [
      ["Şimdiki zaman", "[[Die Rechnung muss bezahlt werden.]]", "Fatura ödenmeli."],
      ["Geçmiş (Präteritum)", "[[Die Rechnung musste bezahlt werden.]]", "Faturanın ödenmesi gerekiyordu."],
      ["können", "[[Das Formular kann online ausgefüllt werden.]]", "Form internetten doldurulabilir."],
      ["nicht dürfen", "[[Hier darf nicht geparkt werden.]]", "Buraya park edilmez (yasak)."],
      ["Yan cümle", "[[Ich weiß, dass die Rechnung bezahlt werden muss.]]", "Faturanın ödenmesi gerektiğini biliyorum."]
    ] },
    { k: "tip", t: "Geçmişi anlatırken işini kolaylaştır: sadece modal fiili Präteritum yap ([[musste]], [[konnte]], [[durfte]], [[sollte]]). Gerisi aynı kalır: [[Der Termin konnte nicht verschoben werden.]] Yan cümlede sıra tersine döner: **Partizip II + werden + modal fiil** — çekimli fiil yine en sona gider." },
    { k: "warn", t: "Sondaki [[werden]] hiçbir zaman çekimlenmez; çekimlenen modal fiildir. „Der Bericht muss geschrieben wird“ ✘ → [[Der Bericht muss geschrieben werden.]] ✔. Ayrıca Partizip II'yi unutma: „Der Bericht muss schreiben werden“ ✘." },
    { k: "h", t: "Zustandspassiv: işlem mi, sonuç mu?" },
    { k: "p", t: "[[werden]] + Partizip II bir **işlemi** anlatır: bir şey şu an yapılıyor. [[sein]] + Partizip II ise işlemin **sonucunu**, yani durumu anlatır: iş bitmiş, sonuç ortada. Almanca buna Zustandspassiv (durum edilgeni) der." },
    { k: "table", h: ["İşlem: werden + Partizip II", "Sonuç: sein + Partizip II"], r: [
      ["[[Die Tür wird geöffnet.]] — Kapı açılıyor.", "[[Die Tür ist geöffnet.]] — Kapı açık (açılmış durumda)."],
      ["[[Der Vertrag wird unterschrieben.]] — Sözleşme imzalanıyor.", "[[Der Vertrag ist unterschrieben.]] — Sözleşme imzalı."],
      ["[[Das Büro wird geschlossen.]] — Ofis kapatılıyor.", "[[Das Büro ist geschlossen.]] — Ofis kapalı."],
      ["[[Der Tisch wird reserviert.]] — Masa ayırtılıyor.", "[[Der Tisch ist reserviert.]] — Masa ayrılmış."]
    ] },
    { k: "tip", t: "Türkçedeki fark tam olarak şu: „kapı **açılıyor**“ (werden) ↔ „kapı **açık**“ (sein). Geçmişteki durum için [[war]] kullanırsın: [[Das Büro war gestern geschlossen.]] (Ofis dün kapalıydı.)" },
    { k: "h", t: "Öznesiz Passiv" },
    { k: "p", t: "Bazen kimin yaptığı da, neyin yapıldığı da önemli değildir; sadece eylem vardır. Türkçede „Burada sigara içilmez“, „Pazar günü çalışılmaz“ deriz. Almancada başa bir [[es]] koyarsın: [[Es wird gearbeitet.]] Ama cümlenin başına başka bir şey gelirse [[es]] tamamen kaybolur: [[Hier wird nicht geraucht.]] · [[Am Sonntag wird nicht gearbeitet.]] Fiil hep 3. tekil kişidir: [[wird]]." },
    { k: "ex", items: [
      ["Die Präsentation muss bis Freitag fertiggestellt werden.", "Sunum cumaya kadar tamamlanmalı."],
      ["Der Termin konnte leider nicht verschoben werden.", "Randevu maalesef ertelenemedi."],
      ["Die Unterlagen sollen per E-Mail geschickt werden.", "Belgelerin e-postayla gönderilmesi isteniyor."],
      ["Ich weiß nicht, ob der Antrag heute noch bearbeitet werden kann.", "Başvurunun bugün işleme alınıp alınamayacağını bilmiyorum."],
      ["Das Problem ist schon gelöst.", "Sorun çoktan çözülmüş durumda."],
      ["In dieser Abteilung wird viel gelacht.", "Bu bölümde çok gülünür."]
    ] },
    { k: "dialog", lines: [
      ["Frau Schmidt", "Herr Kaya, ist der Vertrag schon unterschrieben?", "Bay Kaya, sözleşme imzalandı mı (imzalı mı)?"],
      ["Herr Kaya", "Noch nicht. Er muss zuerst von der Rechtsabteilung geprüft werden.", "Henüz değil. Önce hukuk bölümü tarafından incelenmesi gerekiyor."],
      ["Frau Schmidt", "Kann das heute noch erledigt werden?", "Bu iş bugün halledilebilir mi?"],
      ["Herr Kaya", "Ich glaube schon. Die Unterlagen sind bereits vorbereitet.", "Sanırım evet. Belgeler zaten hazırlanmış durumda."],
      ["Frau Schmidt", "Gut. Und denken Sie daran: Im Besprechungsraum darf nicht gegessen werden.", "Güzel. Bir de unutmayın: Toplantı odasında yemek yenmez."],
      ["Herr Kaya", "Keine Sorge, dort wird nur gearbeitet.", "Merak etmeyin, orada sadece çalışılır."]
    ] }
  ],
  listening: {
    dictation: [
      ["Die Rechnung muss heute bezahlt werden.", "Fatura bugün ödenmeli."],
      ["Das Büro ist am Samstag geschlossen.", "Ofis cumartesi günü kapalı."],
      ["Hier darf nicht geraucht werden.", "Burada sigara içilmez (yasak)."],
      ["Der Fehler konnte schnell gefunden werden.", "Hata çabucak bulunabildi."]
    ],
    dialog: {
      lines: [
        ["A", "Entschuldigung, ist das Bürgeramt heute geöffnet?", "Affedersiniz, Bürgeramt bugün açık mı?"],
        ["B", "Ja, aber nur bis zwölf Uhr. Danach wird hier renoviert.", "Evet, ama sadece saat on ikiye kadar. Sonra burada tadilat yapılacak."],
        ["A", "Kann die Anmeldung auch online gemacht werden?", "İkamet kaydı internetten de yapılabilir mi?"],
        ["B", "Nein, das Formular muss persönlich abgegeben werden.", "Hayır, formun şahsen teslim edilmesi gerekiyor."],
        ["A", "Und muss vorher ein Termin gebucht werden?", "Peki önceden randevu alınması gerekiyor mu?"],
        ["B", "Ja, ohne Termin wird leider niemand bedient.", "Evet, randevusuz maalesef kimseye hizmet verilmiyor."]
      ],
      qs: [
        { q: "Bürgeramt bugün saat kaça kadar açık?", o: ["Saat 12'ye kadar", "Bütün gün", "Bugün kapalı"], a: 0 },
        { q: "Form nasıl teslim edilmeli?", o: ["İnternetten", "Şahsen", "Postayla"], a: 1 }
      ]
    }
  },
  speaking: {
    repeat: [
      ["Das muss sofort erledigt werden.", "Bu hemen halledilmeli."],
      ["Der Vertrag ist schon unterschrieben.", "Sözleşme çoktan imzalı."],
      ["Hier wird nicht geraucht.", "Burada sigara içilmez."],
      ["Die E-Mail konnte nicht gesendet werden.", "E-posta gönderilemedi."]
    ],
    task: { prompt: "Yeni bir iş arkadaşına ofisin kurallarını anlat: Neler yapılmalı, neler yasak, neler nasıl yapılır? En az dört cümle kur (muss … werden, darf nicht … werden, wird …, ist geschlossen).", sample: "Der Computer muss abends ausgeschaltet werden. Im Büro darf nicht geraucht werden. In der Küche wird nach dem Essen aufgeräumt. Die Tür ist ab 19 Uhr geschlossen." }
  },
  writing: {
    translate: [
      ["Rapor yarına kadar yazılmalı.", "Der Bericht muss bis morgen geschrieben werden."],
      ["Mağaza pazar günü kapalı.", "Das Geschäft ist am Sonntag geschlossen.", "Der Laden ist am Sonntag geschlossen.", "Das Geschäft ist sonntags geschlossen."],
      ["Burada park edilmez.", "Hier wird nicht geparkt.", "Hier darf nicht geparkt werden."],
      ["Sorun çözülemedi.", "Das Problem konnte nicht gelöst werden."]
    ],
    task: { prompt: "Bir müşteriye kısa bir e-posta yaz: Siparişinin durumunu anlat — ne hazır, ne hâlâ yapılmalı, paket ne zaman alınabilir?", sample: "Sehr geehrte Frau Schmidt, Ihre Bestellung ist bereits verpackt. Die Rechnung muss noch geprüft werden. Das Paket kann morgen abgeholt werden. Mit freundlichen Grüßen, Burak Kaya", keys: ["werden", "muss", "ist"] }
  },
  questions: [
    { t: "mc", q: "Der Antrag muss bis Montag ___.", o: ["abgegeben werden", "abgegeben wird", "abgeben werden", "abgegeben worden"], a: 0, e: "Modal fiilli Passiv: Partizip II + werden (mastar) en sonda." },
    { t: "mc", q: "Hangi cümle bir durumu (işlemin sonucunu) anlatır?", o: ["Das Fenster wird geöffnet.", "Das Fenster ist geöffnet.", "Das Fenster muss geöffnet werden.", "Man öffnet das Fenster."], a: 1, e: "sein + Partizip II sonucu anlatır: pencere artık açık." },
    { t: "mc", q: "Gestern ___ der Termin leider abgesagt werden.", o: ["muss", "müssen", "musste", "gemusst"], a: 2, e: "Geçmişte modal fiil Präteritum olur: musste … werden." },
    { t: "mc", q: "Ich weiß, dass die Rechnung heute ___.", o: ["muss bezahlt werden", "bezahlt muss werden", "werden bezahlt muss", "bezahlt werden muss"], a: 3, e: "Yan cümlede sıra: Partizip II + werden + modal fiil (en sonda)." },
    { t: "mc", q: "Am Sonntag ___ nicht gearbeitet.", o: ["wird es", "werden", "wird", "es wird"], a: 2, e: "Cümle başka bir öğeyle başlarsa „es“ düşer; fiil 3. tekil: wird." },
    { t: "mc", q: "Der Tisch ___ schon reserviert. Sie können ihn leider nicht haben.", o: ["wird", "ist", "hat", "muss"], a: 1, e: "Masa çoktan ayrılmış durumda: sonuç → sein + Partizip II." },
    { t: "fill", q: "Das Formular kann online ___ werden. (ausfüllen)", a: ["ausgefüllt"], e: "Modal fiilli Passiv'de asıl fiil Partizip II olur: ausgefüllt." },
    { t: "fill", q: "Die Bank ___ heute geschlossen. (durum: sein)", a: ["ist"], e: "Durum anlatılıyor: sein + Partizip II → ist geschlossen." },
    { t: "fill", q: "Die Dokumente ___ gestern geprüft werden. (müssen, Präteritum)", a: ["mussten"], e: "Özne çoğul (die Dokumente) ve geçmiş zaman → mussten." },
    { t: "fill", q: "In der Bibliothek ___ nicht laut gesprochen. (werden)", a: ["wird"], e: "Öznesiz Passiv'de fiil her zaman 3. tekil: wird." },
    { t: "tf", q: "Modal fiilli Passiv'de cümlenin sonundaki „werden“ özneye göre çekimlenir.", a: false, e: "Sondaki „werden“ hep mastar kalır; özneye göre çekimlenen modal fiildir." },
    { t: "tf", q: "„Die Tür ist geöffnet“ cümlesi kapının şu an açık olduğunu (sonucu) anlatır.", a: true, e: "sein + Partizip II = Zustandspassiv, yani işlemin sonucu." },
    { t: "tf", q: "„Hier wird es nicht geraucht“ cümlesi doğrudur.", a: false, e: "Başta „hier“ olduğu için „es“ kullanılmaz: Hier wird nicht geraucht." },
    { t: "order", a: "Der Vertrag muss heute unterschrieben werden.", tr: "Sözleşme bugün imzalanmalı.", alt: ["Heute muss der Vertrag unterschrieben werden."], e: "Modal fiil 2. yerde, Partizip II + werden en sonda." },
    { t: "order", a: "Am Wochenende wird bei uns nicht gearbeitet.", tr: "Hafta sonu bizde çalışılmaz.", alt: ["Bei uns wird am Wochenende nicht gearbeitet."], e: "Öznesiz Passiv: başta başka bir öğe varsa „es“ kullanılmaz." },
    { t: "match", p: [["wird geöffnet", "açılıyor"], ["ist geöffnet", "açık (açılmış durumda)"], ["muss geöffnet werden", "açılmalı"], ["konnte geöffnet werden", "açılabildi"]], e: "werden = işlem, sein = sonuç, modal fiil + Partizip II + werden = gereklilik / imkân." }
  ]
});
