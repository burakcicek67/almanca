DE.addLesson({
  id: "a1-03-satzbau-fragen",
  level: "A1",
  title: "Cümle Yapısı ve Sorular",
  titleDe: "Satzbau und Fragen",
  summary: "Fiil hep 2. sırada; W-soruları ve evet/hayır soruları nasıl kurulur?",
  minutes: 15,
  sections: [
    { k: "p", t: "Türkçede fiil cümlenin sonunda durur: „Bugün Berlin'de **çalışıyorum**.“ Almancada ise düz cümlede fiilin yeri sabittir: her zaman **2. sırada**. Bu, Almancanın en önemli kuralıdır; bunu oturtursan cümlelerin hemen „Almanca gibi“ durur." },
    { k: "h", t: "Fiil 2. sırada" },
    { k: "table", h: ["1. sıra", "2. sıra (fiil)", "Geri kalan", "Türkçe"], r: [
      ["Ich", "**arbeite**", "heute in Berlin.", "Bugün Berlin'de çalışıyorum."],
      ["Heute", "**arbeite**", "ich in Berlin.", "Bugün Berlin'de çalışıyorum."],
      ["In Berlin", "**arbeite**", "ich heute.", "Berlin'de bugün çalışıyorum."],
      ["Mein Kollege Burak", "**kommt**", "aus der Türkei.", "İş arkadaşım Burak Türkiye'den geliyor."]
    ] },
    { k: "rule", t: "**1. sıra (özne, zaman ya da yer) + FİİL + gerisi.** Başa özne dışında bir şey gelirse özne fiilin hemen arkasına geçer → [[Ich arbeite heute.]] · [[Heute arbeite ich.]]" },
    { k: "warn", t: "Türklerin en tipik hatası: „Heute ich arbeite“ ✘. Başa zaman ya da yer geldiyse özne fiilden **sonra** gelir: [[Heute arbeite ich.]] ✔ İkinci hata, Türkçedeki gibi fiili sona atmaktır: „Ich heute in Berlin arbeite“ ✘ → [[Ich arbeite heute in Berlin.]] ✔" },
    { k: "tip", t: "„2. sıra“ ikinci kelime demek değildir, ikinci **blok** demektir. Birlikte tek bir bilgi veren kelimeler tek blok sayılır: [[Mein Kollege Burak kommt aus der Türkei.]] Burada ilk üç kelime tek bloktur, fiil yine 2. sıradadır." },
    { k: "h", t: "W-soruları" },
    { k: "table", h: ["Soru kelimesi", "Türkçe", "Örnek"], r: [
      ["[[wer]]", "kim", "[[Wer ist das?]]"],
      ["[[was]]", "ne", "[[Was machst du?]]"],
      ["[[wo]]", "nerede", "[[Wo wohnst du?]]"],
      ["[[woher]]", "nereden", "[[Woher kommen Sie?]]"],
      ["[[wohin]]", "nereye", "[[Wohin gehst du?]]"],
      ["[[wann]]", "ne zaman", "[[Wann kommt der Bus?]]"],
      ["[[wie]]", "nasıl", "[[Wie heißt du?]]"],
      ["[[warum]]", "neden", "[[Warum lernst du Deutsch?]]"],
      ["[[wie viel]]", "ne kadar", "[[Wie viel kostet das?]]"]
    ] },
    { k: "p", t: "W-sorularında da kural aynıdır: soru kelimesi 1. sırada, fiil 2. sırada, özne ondan sonra. İngilizce biliyorsan dikkat: [[wer]] „kim“ demektir, „nerede“ ise [[wo]] olur. Türkçedeki „nere-“ üçe ayrılır: [[wo]] (nerede), [[woher]] (nereden), [[wohin]] (nereye)." },
    { k: "h", t: "Evet/hayır soruları" },
    { k: "p", t: "Türkçede soruyu „mı / mi“ ile kurarız. Almancada soru eki yoktur; bunun yerine **fiil başa geçer**: [[Du kommst heute.]] → [[Kommst du heute?]] Cevap [[Ja.]] ya da [[Nein.]] olur." },
    { k: "tip", t: "Soru olumsuzsa ve sen „Yoo, tam tersine!“ demek istiyorsan „Ja“ yerine [[Doch!]] dersin: [[Kommst du nicht?]] — [[Doch, ich komme.]] Türkçede bunun tek kelimelik bir karşılığı yok; „yok canım, geliyorum“ gibi düşün." },
    { k: "ex", items: [
      ["Morgen habe ich Zeit.", "Yarın vaktim var."],
      ["Jetzt lernen wir Deutsch.", "Şimdi Almanca öğreniyoruz."],
      ["Wo arbeitest du?", "Nerede çalışıyorsun?"],
      ["Wann beginnt der Kurs?", "Kurs ne zaman başlıyor?"],
      ["Wohnen Sie in Berlin?", "Berlin'de mi oturuyorsunuz?"],
      ["Kommst du nicht? – Doch, ich komme.", "Gelmiyor musun? – Yoo, geliyorum."]
    ] },
    { k: "dialog", lines: [
      ["Frau Schmidt", "Guten Tag. Wie heißen Sie?", "İyi günler. Adınız ne?"],
      ["Burak", "Ich heiße Burak Kaya.", "Adım Burak Kaya."],
      ["Frau Schmidt", "Wo wohnen Sie, Herr Kaya?", "Nerede oturuyorsunuz, Bay Kaya?"],
      ["Burak", "Ich wohne in der Goethestraße.", "Goethe Caddesi'nde oturuyorum."],
      ["Frau Schmidt", "Arbeiten Sie schon in Berlin?", "Şimdiden Berlin'de çalışıyor musunuz?"],
      ["Burak", "Ja, seit Montag arbeite ich hier.", "Evet, pazartesiden beri burada çalışıyorum."]
    ] }
  ],
  listening: {
    dictation: [
      ["Heute arbeite ich in Berlin.", "Bugün Berlin'de çalışıyorum."],
      ["Wo wohnst du?", "Nerede oturuyorsun?"],
      ["Kommst du morgen?", "Yarın geliyor musun?"],
      ["Wann beginnt der Kurs?", "Kurs ne zaman başlıyor?"]
    ],
    dialog: {
      lines: [
        ["A", "Hallo Burak! Wann kommst du morgen?", "Merhaba Burak! Yarın ne zaman geliyorsun?"],
        ["B", "Morgen komme ich um neun Uhr.", "Yarın saat dokuzda geliyorum."],
        ["A", "Hast du morgen Zeit? Wir haben ein Meeting.", "Yarın vaktin var mı? Bir toplantımız var."],
        ["B", "Ja, klar. Wo ist das Meeting?", "Evet, tabii. Toplantı nerede?"],
        ["A", "Das Meeting ist in Raum drei.", "Toplantı üç numaralı odada."]
      ],
      qs: [
        { q: "Burak yarın saat kaçta geliyor?", o: ["Sekizde", "Dokuzda", "Onda"], a: 1 },
        { q: "Toplantı nerede?", o: ["Üç numaralı odada", "Şefin ofisinde", "Kantinde"], a: 0 }
      ]
    }
  },
  speaking: {
    repeat: [
      ["Heute arbeite ich lange.", "Bugün uzun çalışıyorum."],
      ["Woher kommen Sie?", "Nerelisiniz?"],
      ["Wohnst du in Berlin?", "Berlin'de mi oturuyorsun?"],
      ["Am Montag habe ich Zeit.", "Pazartesi vaktim var."]
    ],
    task: { prompt: "Yeni bir iş arkadaşına üç soru sor: adı ne, nerede oturuyor, o da Almanca öğreniyor mu?", sample: "Wie heißt du? Wo wohnst du? Lernst du auch Deutsch?" }
  },
  writing: {
    translate: [
      ["Bugün Berlin'de çalışıyorum. („Heute“ ile başla)", "Heute arbeite ich in Berlin."],
      ["Nerede oturuyorsun?", "Wo wohnst du?"],
      ["Yarın geliyor musun?", "Kommst du morgen?"],
      ["Kurs ne zaman başlıyor?", "Wann beginnt der Kurs?", "Wann fängt der Kurs an?"]
    ],
    task: { prompt: "Haftanı anlat: üç cümle yaz ve her birine farklı bir zaman ifadesiyle başla (örneğin Heute, Am Montag, Jetzt).", sample: "Heute arbeite ich im Büro. Am Montag habe ich Deutschkurs. Jetzt lerne ich Deutsch.", keys: ["heute", "ich", "am"] }
  },
  questions: [
    { t: "mc", q: "Hangi cümle doğru?", o: ["Heute ich arbeite in Berlin.", "Heute arbeite ich in Berlin.", "Heute in Berlin ich arbeite.", "Ich heute arbeite in Berlin."], a: 1, e: "Fiil 2. sırada; başta „Heute“ olduğu için özne fiilden sonra gelir." },
    { t: "mc", q: "___ wohnst du? — In Köln.", o: ["Wo", "Wer", "Wann", "Woher"], a: 0, e: "Cevap bir yer bildiriyor (nerede?) → wo." },
    { t: "mc", q: "___ kommen Sie? — Aus der Türkei.", o: ["Wo", "Wohin", "Wer", "Woher"], a: 3, e: "„aus der Türkei“ nereden sorusunun cevabıdır → woher." },
    { t: "mc", q: "___ beginnt der Kurs? — Um neun Uhr.", o: ["Wer", "Was", "Wann", "Warum"], a: 2, e: "Cevap bir saat bildiriyor (ne zaman?) → wann." },
    { t: "mc", q: "„Bugün geliyor musun?“ Almancada nasıl sorulur?", o: ["Du heute kommst?", "Heute du kommst?", "Was kommst du heute?", "Kommst du heute?"], a: 3, e: "Evet/hayır sorusunda fiil başa geçer." },
    { t: "mc", q: "„Kommst du nicht?“ — Geliyorsun ve bunu söylemek istiyorsun. Nasıl cevap verirsin?", o: ["Ja, ich komme.", "Nein, ich komme.", "Doch, ich komme.", "Nicht, ich komme."], a: 2, e: "Olumsuz soruya olumlu cevap „doch“ ile verilir." },
    { t: "fill", q: "Am Montag ___ ich in Hamburg. (arbeiten)", a: ["arbeite"], e: "Fiil 2. sırada ve özne „ich“ olduğu için: arbeite." },
    { t: "fill", q: "___ heißt du? — Ich heiße Lena. (soru kelimesi)", a: ["Wie"], e: "Ad sorarken „wie“ kullanılır: Wie heißt du?" },
    { t: "fill", q: "___ du heute Zeit? (haben)", a: ["Hast"], e: "Evet/hayır sorusunda fiil başta: Hast du …?" },
    { t: "fill", q: "___ ist das? — Das ist Frau Schmidt. (soru kelimesi: kim)", a: ["Wer"], e: "wer = kim." },
    { t: "tf", q: "Düz cümlede çekimli fiil her zaman 2. sırada durur.", a: true, e: "Bu, Almanca cümlenin temel kuralıdır." },
    { t: "tf", q: "Cümle „Heute“ ile başlarsa özne fiilden önce gelir: „Heute ich komme.“", a: false, e: "Fiil 2. sırada kalır, özne arkasına geçer: Heute komme ich." },
    { t: "tf", q: "Evet/hayır sorularında fiil cümlenin başına geçer.", a: true, e: "Almancada soru eki yoktur; soru, fiili başa alarak kurulur." },
    { t: "order", a: "Heute arbeite ich in Berlin.", tr: "Bugün Berlin'de çalışıyorum.", alt: ["Ich arbeite heute in Berlin.", "In Berlin arbeite ich heute."], e: "Hangi blokla başlarsan başla, fiil 2. sırada durur." },
    { t: "order", a: "Warum lernst du Deutsch?", tr: "Neden Almanca öğreniyorsun?", e: "W-sorusu: soru kelimesi + fiil + özne." },
    { t: "match", p: [["wer", "kim"], ["wo", "nerede"], ["wann", "ne zaman"], ["warum", "neden"]], e: "En sık kullanılan dört soru kelimesi." }
  ]
});
