DE.addLesson({
  id: "a0-05-zeit",
  level: "A0",
  title: "Günler, Aylar ve Saat",
  titleDe: "Wochentage, Monate und Uhrzeit",
  summary: "Günler, aylar, mevsimler ve saat; am, im, um ile randevu söyleme.",
  minutes: 15,
  sections: [
    { k: "p", t: "Türkçede zamanı tek bir ekle söyleriz: pazartesi**de**, ocak**ta**, saat sekiz**de**. Almancada ek yerine ismin önüne küçük bir kelime gelir ve üç farklı kelime vardır: [[am]], [[im]], [[um]]. Almanya'da her şey randevuyla ([[der Termin]]) yürür; günü ve saati doğru anlamak ilk günden şart." },
    { k: "h", t: "Günler" },
    { k: "table", h: ["Almanca", "Türkçe", "Almanca", "Türkçe"], r: [
      ["[[Montag]]", "pazartesi", "[[Freitag]]", "cuma"],
      ["[[Dienstag]]", "salı", "[[Samstag]]", "cumartesi"],
      ["[[Mittwoch]]", "çarşamba", "[[Sonntag]]", "pazar"],
      ["[[Donnerstag]]", "perşembe", "[[das Wochenende]]", "hafta sonu"]
    ] },
    { k: "h", t: "Aylar ve mevsimler" },
    { k: "table", h: ["Mevsim", "Türkçe", "Aylar"], r: [
      ["[[der Frühling]]", "ilkbahar", "[[März]], [[April]], [[Mai]]"],
      ["[[der Sommer]]", "yaz", "[[Juni]], [[Juli]], [[August]]"],
      ["[[der Herbst]]", "sonbahar", "[[September]], [[Oktober]], [[November]]"],
      ["[[der Winter]]", "kış", "[[Dezember]], [[Januar]], [[Februar]]"]
    ] },
    { k: "rule", t: "**am + gün · im + ay / mevsim · um + saat** → [[am Montag]], [[im Januar]], [[im Sommer]], [[um acht Uhr]]." },
    { k: "tip", t: "Türkçedeki tek „-de / -da“ eki Almancada üçe ayrılıyor. Aklında tut: **um** = saatin tam noktası, **am** = gün, **im** = ayın ya da mevsimin „içinde“. [[heute]], [[morgen]] ve [[gestern]] kelimelerinin önüne ise hiçbir şey gelmez: [[Ich komme morgen.]]" },
    { k: "h", t: "Saat kaç?" },
    { k: "p", t: "Saati sormak için: [[Wie spät ist es?]] ya da [[Wie viel Uhr ist es?]] Günlük konuşmada 12 saatlik sistem kullanılır. Trende, randevuda ve resmi yazılarda ise 24 saatlik sistemle, önce saat sonra dakika okunur." },
    { k: "table", h: ["Saat", "Günlük konuşma", "Resmi okuma"], r: [
      ["15:00", "[[Es ist drei Uhr.]]", "[[Es ist fünfzehn Uhr.]]"],
      ["15:10", "[[Es ist zehn nach drei.]]", "[[Es ist fünfzehn Uhr zehn.]]"],
      ["15:15", "[[Es ist Viertel nach drei.]]", "[[Es ist fünfzehn Uhr fünfzehn.]]"],
      ["15:30", "[[Es ist halb vier.]]", "[[Es ist fünfzehn Uhr dreißig.]]"],
      ["15:45", "[[Es ist Viertel vor vier.]]", "[[Es ist fünfzehn Uhr fünfundvierzig.]]"]
    ] },
    { k: "warn", t: "En tehlikeli tuzak: [[halb vier]] = **3:30**, 4:30 değil! Türkçede „üç buçuk“ deriz, yani üçe yarım ekleriz; Almanca ise „dörde yarım kaldı“ diye düşünür. Kural: halb + **bir sonraki saat**. Emin değilsen resmi okumayı kullan: [[fünfzehn Uhr dreißig]]." },
    { k: "h", t: "heute, morgen, gestern" },
    { k: "p", t: "[[heute]] = bugün, [[morgen]] = yarın, [[gestern]] = dün, [[jetzt]] = şimdi. Dikkat: küçük harfle [[morgen]] „yarın“, büyük harfle [[der Morgen]] „sabah“ demektir. „Yarın sabah“ ise [[morgen früh]] olur." },
    { k: "ex", items: [
      ["Wie spät ist es?", "Saat kaç?"],
      ["Es ist halb neun.", "Saat sekiz buçuk."],
      ["Der Termin ist am Montag um zehn Uhr.", "Randevu pazartesi saat onda."],
      ["Im Winter ist es kalt.", "Kışın hava soğuk."],
      ["Heute ist Freitag.", "Bugün cuma."],
      ["Morgen ist Samstag.", "Yarın cumartesi."],
      ["Mein Geburtstag ist im Mai.", "Doğum günüm mayısta."]
    ] },
    { k: "dialog", lines: [
      ["Burak", "Guten Tag! Wann ist der Termin?", "İyi günler! Randevu ne zaman?"],
      ["Frau Schmidt", "Der Termin ist am Donnerstag.", "Randevu perşembe günü."],
      ["Burak", "Um wie viel Uhr?", "Saat kaçta?"],
      ["Frau Schmidt", "Um halb zehn.", "Dokuz buçukta."],
      ["Burak", "Also am Donnerstag um neun Uhr dreißig. Danke!", "Yani perşembe saat 9:30'da. Teşekkürler!"],
      ["Frau Schmidt", "Genau. Bis Donnerstag!", "Aynen. Perşembe görüşürüz!"]
    ] }
  ],
  listening: {
    dictation: [
      ["Heute ist Montag.", "Bugün pazartesi."],
      ["Es ist halb vier.", "Saat üç buçuk."],
      ["Der Termin ist um acht Uhr.", "Randevu saat sekizde."],
      ["Im Sommer ist es warm.", "Yazın hava sıcak."]
    ],
    dialog: {
      lines: [
        ["A", "Entschuldigung, wie spät ist es?", "Affedersin, saat kaç?"],
        ["B", "Es ist Viertel vor neun.", "Dokuza çeyrek var."],
        ["A", "Oh! Das Meeting ist um neun Uhr.", "Ah! Toplantı saat dokuzda."],
        ["B", "Nein, das Meeting ist morgen, am Mittwoch.", "Hayır, toplantı yarın, çarşamba günü."],
        ["A", "Ach so, heute ist Dienstag. Danke!", "Ha, bugün salı. Teşekkürler!"]
      ],
      qs: [
        { q: "Şu an saat kaç?", o: ["8:45", "9:15", "9:45"], a: 0 },
        { q: "Toplantı hangi gün?", o: ["Salı", "Çarşamba", "Perşembe"], a: 1 }
      ]
    }
  },
  speaking: {
    repeat: [
      ["Wie spät ist es?", "Saat kaç?"],
      ["Es ist Viertel nach sieben.", "Saat yediyi çeyrek geçiyor."],
      ["Der Termin ist am Freitag um zehn Uhr.", "Randevu cuma saat onda."],
      ["Heute ist Montag, morgen ist Dienstag.", "Bugün pazartesi, yarın salı."]
    ],
    task: { prompt: "Bugünün hangi gün olduğunu, saatin kaç olduğunu ve doğum gününün hangi ayda olduğunu söyle.", sample: "Heute ist Dienstag. Es ist halb neun. Mein Geburtstag ist im Mai." }
  },
  writing: {
    translate: [
      ["Saat kaç?", "Wie spät ist es?", "Wie viel Uhr ist es?"],
      ["Saat üç buçuk. (günlük konuşma)", "Es ist halb vier."],
      ["Bugün cuma.", "Heute ist Freitag."],
      ["Randevu pazartesi saat sekizde.", "Der Termin ist am Montag um acht Uhr.", "Der Termin ist am Montag um 8 Uhr.", "Der Termin ist am Montag um acht."]
    ],
    task: { prompt: "Bugünün gününü, şu anki saati ve bir randevunun gününü ve saatini yaz.", sample: "Heute ist Mittwoch. Es ist halb zehn. Der Termin ist am Freitag um acht Uhr.", keys: ["heute", "am", "um", "uhr"] }
  },
  questions: [
    { t: "mc", q: "Der Termin ist ___ Montag.", o: ["am", "im", "um", "in"], a: 0, e: "Günlerle „am“ kullanılır: am Montag." },
    { t: "mc", q: "Das Meeting ist ___ 8 Uhr.", o: ["am", "im", "um", "an"], a: 2, e: "Saatle „um“ kullanılır: um 8 Uhr." },
    { t: "mc", q: "___ Januar ist es kalt.", o: ["Am", "Im", "Um", "An"], a: 1, e: "Aylar ve mevsimlerle „im“ kullanılır: im Januar." },
    { t: "mc", q: "„Es ist halb vier.“ Saat kaç?", o: ["4:30", "4:15", "3:45", "3:30"], a: 3, e: "halb + bir sonraki saat: halb vier = 3:30." },
    { t: "mc", q: "15:45 günlük konuşmada nasıl söylenir?", o: ["Viertel nach vier", "Viertel vor vier", "halb vier", "Viertel vor drei"], a: 1, e: "Dörde çeyrek var: Viertel vor vier." },
    { t: "mc", q: "Heute ist Mittwoch. Morgen ist ___.", o: ["Dienstag", "Montag", "Donnerstag", "Freitag"], a: 2, e: "Mittwoch'tan (çarşamba) sonra Donnerstag (perşembe) gelir." },
    { t: "fill", q: "Der Kurs ist ___ Freitag. (günle kullanılan kelime)", a: ["am"], e: "Günlerle „am“ kullanılır." },
    { t: "fill", q: "Es ist Viertel ___ acht. (8:15)", a: ["nach"], e: "nach = geçiyor: sekizi çeyrek geçiyor." },
    { t: "fill", q: "Wie ___ ist es? — Es ist zehn Uhr. (geç)", a: ["spät", "spaet"], e: "Saat sorma kalıbı: Wie spät ist es?" },
    { t: "fill", q: "Morgen ist Sonntag. Heute ist ___. (gün)", a: ["Samstag", "Sonnabend"], e: "Pazardan (Sonntag) önceki gün cumartesidir: Samstag." },
    { t: "tf", q: "„halb neun“ saat 9:30 demektir.", a: false, e: "halb neun = 8:30; Almanca „dokuza yarım kaldı“ diye düşünür." },
    { t: "tf", q: "Aylar ve mevsimlerle „im“ kullanılır: im Mai, im Sommer.", a: true, e: "im = ayın ya da mevsimin içinde." },
    { t: "tf", q: "Resmi okumada 15:30 „fünfzehn Uhr dreißig“ diye söylenir.", a: true, e: "Resmi okumada önce saat, sonra „Uhr“, sonra dakika gelir." },
    { t: "order", a: "Der Termin ist am Montag um zehn Uhr.", tr: "Randevu pazartesi saat onda.", alt: ["Am Montag um zehn Uhr ist der Termin.", "Am Montag ist der Termin um zehn Uhr.", "Der Termin ist um zehn Uhr am Montag."], e: "Günle „am“, saatle „um“ kullanılır." },
    { t: "order", a: "Es ist Viertel vor neun.", tr: "Saat dokuza çeyrek var.", e: "vor = var (kala): Viertel vor neun = 8:45." },
    { t: "match", p: [["halb drei", "2:30"], ["Viertel nach drei", "3:15"], ["Viertel vor drei", "2:45"], ["drei Uhr", "3:00"]], e: "halb = bir sonraki saate yarım, nach = geçiyor, vor = var." }
  ]
});
