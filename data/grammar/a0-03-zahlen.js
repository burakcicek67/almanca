DE.addLesson({
  id: "a0-03-zahlen",
  level: "A0",
  title: "Sayılar: Telefon, Yaş, Fiyat",
  titleDe: "Zahlen von 0 bis 100",
  summary: "0'dan 100'e sayılar; telefon numaranı, yaşını ve bir fiyatı söyle.",
  minutes: 15,
  sections: [
    { k: "p", t: "Türkçede sayılar çok düzenlidir: „yirmi bir“ — önce onluk, sonra birlik. Almancada 21'den itibaren sıra **tersine döner**: [[einundzwanzig]], yani „bir-ve-yirmi“. Telefon numarası verirken, yaşını söylerken, kasada fiyatı anlarken sayılar ilk günden lazım; o yüzden şimdi sağlam öğrenelim." },
    { k: "h", t: "0–12" },
    { k: "table", h: ["Sayı", "Almanca", "Sayı", "Almanca"], r: [
      ["0", "[[null]]", "7", "[[sieben]]"],
      ["1", "[[eins]]", "8", "[[acht]]"],
      ["2", "[[zwei]]", "9", "[[neun]]"],
      ["3", "[[drei]]", "10", "[[zehn]]"],
      ["4", "[[vier]]", "11", "[[elf]]"],
      ["5", "[[fünf]]", "12", "[[zwölf]]"],
      ["6", "[[sechs]]", "", ""]
    ] },
    { k: "h", t: "13–19 ve onluklar" },
    { k: "table", h: ["Sayı", "Almanca", "Sayı", "Almanca"], r: [
      ["13", "[[dreizehn]]", "20", "[[zwanzig]]"],
      ["14", "[[vierzehn]]", "30", "[[dreißig]]"],
      ["15", "[[fünfzehn]]", "40", "[[vierzig]]"],
      ["16", "[[sechzehn]]", "50", "[[fünfzig]]"],
      ["17", "[[siebzehn]]", "60", "[[sechzig]]"],
      ["18", "[[achtzehn]]", "70", "[[siebzig]]"],
      ["19", "[[neunzehn]]", "80", "[[achtzig]]"],
      ["100", "[[hundert]]", "90", "[[neunzig]]"]
    ] },
    { k: "warn", t: "Yazımda dört tuzak var: [[sechzehn]] ve [[sechzig]] (sechs'in sonundaki „s“ düşer), [[siebzehn]] ve [[siebzig]] (sieben'in „en“i düşer). Ayrıca 30 tek istisnadır: [[dreißig]] „-ßig“ ile, diğer onluklar „-zig“ ile biter." },
    { k: "h", t: "21–99: önce birler" },
    { k: "rule", t: "21–99: **birler + und + onlar**, hepsi tek kelime → [[einundzwanzig]] (1 + 20), [[fünfunddreißig]] (5 + 30), [[neunundneunzig]] (9 + 90)." },
    { k: "tip", t: "Türkçe düşünürsen 45'i 54 yazarsın! Biri sana [[fünfundvierzig]] dediğinde önce 5'i duyarsın, ama o birler basamağıdır: 45. Telefon numarası not alırken acele etme, sayının bitmesini bekle. Bir de: [[eins]] sayının içinde „ein“ olur: [[einundzwanzig]] („einsundzwanzig“ değil)." },
    { k: "ex", items: [
      ["einundzwanzig", "21 (bir-ve-yirmi)"],
      ["zweiunddreißig", "32"],
      ["siebenundvierzig", "47"],
      ["achtundsechzig", "68"],
      ["dreiundachtzig", "83"],
      ["neunundneunzig", "99"]
    ] },
    { k: "h", t: "Telefon, yaş, fiyat" },
    { k: "table", h: ["Durum", "Soru", "Cevap"], r: [
      ["Telefon", "[[Wie ist Ihre Telefonnummer?]]", "[[Meine Nummer ist null eins sieben sechs, vier fünf, zwei drei.]]"],
      ["Yaş", "[[Wie alt sind Sie?]]", "[[Ich bin dreißig Jahre alt.]]"],
      ["Fiyat", "[[Was kostet das?]]", "[[Das kostet drei Euro fünfzig.]]"]
    ] },
    { k: "tip", t: "Fiyat Türkçedeki gibi **virgülle** yazılır: 3,50 €. Okurken virgül söylenmez: [[drei Euro fünfzig]]. Telefon numarası rakam rakam ya da ikişer ikişer okunur. Yaş söylerken kısaca [[Ich bin dreißig.]] da diyebilirsin. Telefonda [[zwei]] yerine bazen [[zwo]] duyarsın; „drei“ ile karışmasın diye böyle derler." },
    { k: "dialog", lines: [
      ["Burak", "Guten Morgen! Was kostet das Brot?", "Günaydın! Ekmek ne kadar?"],
      ["Verkäuferin", "Das kostet drei Euro fünfzig.", "3,50 avro."],
      ["Burak", "Und was kostet der Kaffee?", "Peki kahve ne kadar?"],
      ["Verkäuferin", "Der Kaffee kostet zwei Euro zwanzig.", "Kahve 2,20 avro."],
      ["Burak", "Gut, beides, bitte.", "Tamam, ikisini de lütfen."],
      ["Verkäuferin", "Das macht fünf Euro siebzig.", "5,70 avro ediyor."]
    ] }
  ],
  listening: {
    dictation: [
      ["Ich bin dreißig Jahre alt.", "Otuz yaşındayım."],
      ["Das kostet zwölf Euro.", "Bu on iki avro."],
      ["Was kostet der Kaffee?", "Kahve ne kadar?"],
      ["Zimmer fünfundvierzig, bitte.", "Kırk beş numaralı oda, lütfen."]
    ],
    dialog: {
      lines: [
        ["A", "Wie alt bist du, Lena?", "Kaç yaşındasın Lena?"],
        ["B", "Ich bin achtundzwanzig. Und du?", "Yirmi sekiz yaşındayım. Ya sen?"],
        ["A", "Ich bin dreiunddreißig.", "Ben otuz üç yaşındayım."],
        ["B", "Und wie ist deine Telefonnummer?", "Peki telefon numaran ne?"],
        ["A", "Null eins sieben, vier vier, neun zwei.", "Sıfır bir yedi, dört dört, dokuz iki."]
      ],
      qs: [
        { q: "Lena kaç yaşında?", o: ["28", "82", "38"], a: 0 },
        { q: "Lena'nın konuştuğu kişi kaç yaşında?", o: ["23", "30", "33"], a: 2 }
      ]
    }
  },
  speaking: {
    repeat: [
      ["Ich bin dreißig Jahre alt.", "Otuz yaşındayım."],
      ["Das kostet drei Euro fünfzig.", "Bu 3,50 avro."],
      ["einundzwanzig, zweiundzwanzig, dreiundzwanzig", "21, 22, 23"],
      ["Was kostet das, bitte?", "Bu ne kadar, lütfen?"]
    ],
    task: { prompt: "Yaşını söyle ve telefon numaranı rakam rakam Almanca oku.", sample: "Ich bin dreißig Jahre alt. Meine Nummer ist null eins sieben sechs, vier fünf, zwei drei, acht eins." }
  },
  writing: {
    translate: [
      ["Otuz yaşındayım. (sayıyı yazıyla)", "Ich bin dreißig Jahre alt.", "Ich bin dreißig.", "Ich bin 30 Jahre alt."],
      ["Bu ne kadar?", "Was kostet das?", "Wie viel kostet das?"],
      ["yirmi bir (yazıyla)", "einundzwanzig"],
      ["Bu beş avro.", "Das kostet fünf Euro.", "Das kostet 5 Euro.", "Das macht fünf Euro."]
    ],
    task: { prompt: "Yaşını yaz, telefon numaranın ilk dört rakamını yazıyla yaz ve bir kahvenin fiyatını söyle.", sample: "Ich bin dreißig Jahre alt. Meine Nummer ist null eins sieben sechs. Ein Kaffee kostet zwei Euro fünfzig.", keys: ["jahre", "kostet", "euro"] }
  },
  questions: [
    { t: "mc", q: "„einundzwanzig“ hangi sayıdır?", o: ["12", "21", "120", "201"], a: 1, e: "ein + und + zwanzig = 1 ve 20 = 21." },
    { t: "mc", q: "47 Almanca nasıl yazılır?", o: ["siebenundvierzig", "vierundsiebzig", "vierzigsieben", "siebenvierzig"], a: 0, e: "Önce birler (sieben), sonra „und“, sonra onlar (vierzig)." },
    { t: "mc", q: "16 sayısının doğru yazımı hangisi?", o: ["sechszehn", "sechzen", "sechzehn", "sechsundzehn"], a: 2, e: "16'da sechs'in sonundaki „s“ düşer: sechzehn." },
    { t: "mc", q: "„Das kostet 3,50 €.“ cümlesinde fiyat nasıl okunur?", o: ["dreiundfünfzig Euro", "fünfzig Euro drei", "drei und fünfzig", "drei Euro fünfzig"], a: 3, e: "Önce avro, sonra sent söylenir: drei Euro fünfzig." },
    { t: "mc", q: "Wie alt bist du? — Ich ___ 30 Jahre alt.", o: ["bin", "habe", "komme", "heiße"], a: 0, e: "Yaş „sein“ fiiliyle söylenir: Ich bin … Jahre alt." },
    { t: "mc", q: "„dreiundsechzig“ hangi sayıdır?", o: ["36", "306", "63", "603"], a: 2, e: "drei (3) birler, sechzig (60) onlar basamağıdır: 63." },
    { t: "fill", q: "20 + 1 = ___ (yazıyla)", a: ["einundzwanzig"], e: "Birler önce gelir ve „eins“ burada „ein“ olur: einundzwanzig." },
    { t: "fill", q: "Ich bin dreißig ___ alt. (yıl)", a: ["Jahre"], e: "Yaş kalıbı: Ich bin + sayı + Jahre alt." },
    { t: "fill", q: "30 = ___ (yazıyla)", a: ["dreißig", "dreissig"], e: "30 tek istisnadır: „-zig“ değil, „-ßig“ ile yazılır." },
    { t: "fill", q: "Was ___ das? — Zwei Euro. (fiyat sorarken kullanılan fiil)", a: ["kostet", "macht"], e: "Fiyat sorusu: Was kostet das? (Kasada toplamı sorarken „Was macht das?“ da denir.)" },
    { t: "tf", q: "Almancada 21–99 arası sayılarda önce birler, sonra onlar basamağı söylenir.", a: true, e: "Kalıp: birler + und + onlar, örneğin einundzwanzig." },
    { t: "tf", q: "30 sayısı „dreizig“ diye yazılır.", a: false, e: "Doğrusu „dreißig“; 30 onluklar içinde tek „-ßig“ ile bitendir." },
    { t: "tf", q: "„fünfundachtzig“ sayısı 58'dir.", a: false, e: "fünf (5) birler, achtzig (80) onlardır: 85." },
    { t: "order", a: "Ich bin dreißig Jahre alt.", tr: "Otuz yaşındayım.", e: "Yaş kalıbı: Ich bin + sayı + Jahre alt." },
    { t: "order", a: "Das Brot kostet drei Euro fünfzig.", tr: "Ekmek 3,50 avro.", alt: ["Drei Euro fünfzig kostet das Brot."], e: "Fiyat söylerken önce avro, sonra sent gelir." },
    { t: "match", p: [["elf", "11"], ["siebzehn", "17"], ["siebzig", "70"], ["siebenundsiebzig", "77"]], e: "-zehn onlu sayıları (13–19), -zig onlukları gösterir." }
  ]
});
