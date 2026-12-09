DE.addLesson({
  id: "a0-04-artikel",
  level: "A0",
  title: "der, die, das: Artikel Fikri",
  titleDe: "Der Artikel: der, die, das",
  summary: "Her ismin bir cinsi var: der, die, das — ve ilk „ein / eine“.",
  minutes: 12,
  sections: [
    { k: "p", t: "Türkçede „masa“, „lamba“, „kitap“ sadece isimdir; cinsiyetleri yoktur. Almancada ise her ismin bir **cinsi** vardır ve bu, ismin önüne gelen küçük bir kelimeyle gösterilir: [[der]], [[die]] ya da [[das]]. Bu kelimeye **Artikel** denir. Türkçeye çoğu zaman hiç çevrilmez, ama Almancada onsuz olmaz." },
    { k: "h", t: "Üç artikel" },
    { k: "table", h: ["Artikel", "Cins", "Örnek", "Türkçe"], r: [
      ["[[der]]", "eril (maskulin)", "[[der Tisch]]", "masa"],
      ["[[die]]", "dişil (feminin)", "[[die Lampe]]", "lamba"],
      ["[[das]]", "nötr (neutral)", "[[das Buch]]", "kitap"]
    ] },
    { k: "warn", t: "Artikel mantıkla bulunmaz! [[das Mädchen]] (kız) nötrdür, [[der Tisch]] (masa) erildir. Türkçe anlamdan tahmin yürütme. Tek sağlam yol: her yeni kelimeyi **artikeliyle birlikte** ezberlemek. „Tisch“ diye değil, [[der Tisch]] diye öğren." },
    { k: "rule", t: "**Yeni isim = artikel + isim**, isim her zaman büyük harfle: [[der Computer]], [[die E-Mail]], [[das Büro]]." },
    { k: "tip", t: "İnsanlarda artikel genelde doğal cinsiyete uyar: [[der Mann]] (adam), [[die Frau]] (kadın), [[der Kollege]] (erkek iş arkadaşı), [[die Kollegin]] (kadın iş arkadaşı). Ezberlerken renk kullanmak işe yarar: der = mavi, die = kırmızı, das = yeşil." },
    { k: "h", t: "Tahmin ipuçları" },
    { k: "table", h: ["İpucu", "Artikel", "Örnekler"], r: [
      ["-ung, -heit, -keit, -ion ile biten isimler", "**die**", "[[die Wohnung]], [[die Gesundheit]], [[die Möglichkeit]], [[die Information]]"],
      ["-chen, -lein ile biten isimler (küçültme)", "**das**", "[[das Mädchen]], [[das Brötchen]], [[das Büchlein]]"],
      ["Günler, aylar, mevsimler", "**der**", "[[der Montag]], [[der Januar]], [[der Sommer]]"]
    ] },
    { k: "h", t: "Was ist das?" },
    { k: "p", t: "Bir şeyi ilk kez tanıtırken Türkçede „bir“ deriz: „Bu bir masa.“ Almancada bunun karşılığı [[ein]] ya da [[eine]]: der ve das isimlerde [[ein]], die isimlerde [[eine]]. Sorusu da çok basit: [[Was ist das?]] (Bu ne?)" },
    { k: "table", h: ["Artikel", "„bir“", "Örnek", "Türkçe"], r: [
      ["der", "**ein**", "[[Das ist ein Tisch.]]", "Bu bir masa."],
      ["das", "**ein**", "[[Das ist ein Buch.]]", "Bu bir kitap."],
      ["die", "**eine**", "[[Das ist eine Lampe.]]", "Bu bir lamba."]
    ] },
    { k: "tip", t: "[[Das ist eine Lampe.]] cümlesinin başındaki „das“ artikel değil, „bu“ demektir ve hiç değişmez. İsmin cinsini ondan sonra gelen ein / eine gösterir." },
    { k: "ex", items: [
      ["Was ist das?", "Bu ne?"],
      ["Das ist ein Computer.", "Bu bir bilgisayar."],
      ["Das ist eine Tasche.", "Bu bir çanta."],
      ["Das ist ein Handy.", "Bu bir cep telefonu."],
      ["Der Computer ist neu.", "Bilgisayar yeni."],
      ["Die Wohnung ist klein.", "Daire küçük."],
      ["Das Büro ist schön.", "Ofis güzel."]
    ] },
    { k: "dialog", lines: [
      ["Burak", "Entschuldigung, was ist das?", "Affedersin, bu ne?"],
      ["Lena", "Das ist ein Drucker.", "Bu bir yazıcı."],
      ["Burak", "Aha, der Drucker. Und das?", "Ha, yazıcı. Peki bu?"],
      ["Lena", "Das ist eine Kaffeemaschine. Sehr wichtig!", "Bu bir kahve makinesi. Çok önemli!"],
      ["Burak", "Die Kaffeemaschine ist super!", "Kahve makinesi süper!"]
    ] }
  ],
  listening: {
    dictation: [
      ["Das ist ein Buch.", "Bu bir kitap."],
      ["Die Lampe ist neu.", "Lamba yeni."],
      ["Was ist das?", "Bu ne?"],
      ["Das ist eine Wohnung.", "Bu bir daire."]
    ],
    dialog: {
      lines: [
        ["A", "Lena, was ist das?", "Lena, bu ne?"],
        ["B", "Das ist ein Schlüssel. Der Schlüssel ist neu.", "Bu bir anahtar. Anahtar yeni."],
        ["A", "Und das? Ist das eine Tasche?", "Peki bu? Bu bir çanta mı?"],
        ["B", "Nein, das ist ein Rucksack.", "Hayır, bu bir sırt çantası."]
      ],
      qs: [
        { q: "İlk nesne ne?", o: ["Bir anahtar", "Bir çanta", "Bir kitap"], a: 0 },
        { q: "İkinci nesne ne?", o: ["Bir çanta", "Bir anahtar", "Bir sırt çantası"], a: 2 }
      ]
    }
  },
  speaking: {
    repeat: [
      ["der Tisch, die Lampe, das Buch", "masa, lamba, kitap"],
      ["Was ist das?", "Bu ne?"],
      ["Das ist eine Tasche.", "Bu bir çanta."],
      ["Das Büro ist schön.", "Ofis güzel."]
    ],
    task: { prompt: "Etrafındaki üç nesneyi göster ve her biri için Almanca „Bu bir …“ de.", sample: "Das ist ein Tisch. Das ist eine Lampe. Das ist ein Handy." }
  },
  writing: {
    translate: [
      ["Bu ne?", "Was ist das?"],
      ["Bu bir kitap.", "Das ist ein Buch."],
      ["Bu bir lamba.", "Das ist eine Lampe."],
      ["Daire yeni.", "Die Wohnung ist neu."]
    ],
    task: { prompt: "Masandaki üç nesneyi „Das ist ein / eine …“ kalıbıyla yaz.", sample: "Das ist ein Computer. Das ist eine Tasse. Das ist ein Handy.", keys: ["das ist", "ein"] }
  },
  questions: [
    { t: "mc", q: "„Wohnung“ kelimesinin artikeli nedir?", o: ["der", "die", "das", "ein"], a: 1, e: "-ung ile biten isimler „die“ alır." },
    { t: "mc", q: "„Mädchen“ kelimesinin artikeli nedir?", o: ["der", "die", "das", "eine"], a: 2, e: "Küçültme eki -chen ile biten isimler her zaman „das“ alır." },
    { t: "mc", q: "„Montag“ kelimesinin artikeli nedir?", o: ["der", "die", "das", "eine"], a: 0, e: "Günler, aylar ve mevsimler „der“ alır." },
    { t: "mc", q: "Das ist ___ Lampe. (die Lampe)", o: ["ein", "der", "das", "eine"], a: 3, e: "die isimlerde „bir“ = eine." },
    { t: "mc", q: "Hangi yazım doğru?", o: ["der Tisch", "der tisch", "Der tisch", "dertisch"], a: 0, e: "İsim büyük harfle yazılır, artikel ayrı ve küçük harfle." },
    { t: "mc", q: "Hangi kelime büyük olasılıkla „die“ alır?", o: ["Brötchen", "Sommer", "Januar", "Information"], a: 3, e: "-ion ile biten isimler „die“ alır." },
    { t: "fill", q: "Das ist ___ Buch. (bir; das Buch)", a: ["ein"], e: "das isimlerde „bir“ = ein." },
    { t: "fill", q: "Das ist ___ Tasche. (bir; die Tasche)", a: ["eine"], e: "die isimlerde „bir“ = eine." },
    { t: "fill", q: "___ Zeitung ist neu. (der / die / das)", a: ["Die"], e: "-ung ile biten isimler „die“ alır: die Zeitung." },
    { t: "fill", q: "___ Brötchen ist gut. (der / die / das)", a: ["Das"], e: "-chen ile biten isimler „das“ alır: das Brötchen." },
    { t: "tf", q: "Almancada bir ismin artikeli, Türkçe anlamına bakarak mantıkla bulunabilir.", a: false, e: "Artikel çoğu zaman mantıkla bulunmaz; kelimeyle birlikte ezberlenir." },
    { t: "tf", q: "Küçültme eki -chen ile biten isimler „das“ alır.", a: true, e: "Küçültme ekleri -chen ve -lein ismi nötr yapar." },
    { t: "tf", q: "„Das ist eine Tisch.“ cümlesi doğrudur.", a: false, e: "Tisch erildir (der Tisch), bu yüzden „ein Tisch“ olmalı." },
    { t: "order", a: "Das ist eine Lampe.", tr: "Bu bir lamba.", e: "Kalıp: Das ist + ein / eine + isim." },
    { t: "order", a: "Die Wohnung ist sehr schön.", tr: "Daire çok güzel.", e: "-ung ile biten „Wohnung“ die alır ve cümle artikelle başlar." },
    { t: "match", p: [["-ung", "die Zeitung"], ["-chen", "das Brötchen"], ["mevsim", "der Sommer"], ["-keit", "die Möglichkeit"]], e: "Sondaki ek ya da kelime grubu artikeli tahmin etmene yardım eder." }
  ]
});
