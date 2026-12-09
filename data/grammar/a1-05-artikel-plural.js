DE.addLesson({
  id: "a1-05-artikel-plural",
  level: "A1",
  title: "Belirli/Belirsiz Artikel ve Çoğul",
  titleDe: "Bestimmter und unbestimmter Artikel, Plural",
  summary: "der mi ein mi, ne zaman artikelsiz — ve isimler nasıl çoğul yapılır?",
  minutes: 15,
  sections: [
    { k: "p", t: "Türkçede „bir masa“ deriz ama İngilizcedeki „the“ gibi belirli bir artikelimiz yoktur; „masa büyük“ der geçeriz. Almancada isim neredeyse hiç yalnız kalmaz: önünde ya belirsiz artikel ([[ein]], [[eine]]) ya da belirli artikel ([[der]], [[die]], [[das]]) durur. Bu derste hangisini ne zaman kullanacağını ve isimleri nasıl çoğul yapacağını öğreniyorsun." },
    { k: "table", h: ["Cins", "Belirli", "Belirsiz", "Örnek"], r: [
      ["eril (maskulin)", "[[der]]", "[[ein]]", "[[der Tisch]] · [[ein Tisch]]"],
      ["dişil (feminin)", "[[die]]", "[[eine]]", "[[die Lampe]] · [[eine Lampe]]"],
      ["nötr (neutral)", "[[das]]", "[[ein]]", "[[das Büro]] · [[ein Büro]]"]
    ] },
    { k: "rule", t: "İlk kez söz ediyorsan ya da „herhangi bir“ diyorsan → **ein / eine**. Aynı şeyden tekrar söz ediyorsan ya da belli bir şeyse → **der / die / das**: [[Das ist ein Büro. Das Büro ist groß.]]" },
    { k: "tip", t: "**ein / eine** Türkçedeki „bir“ gibidir. Belirli artikelin Türkçede tek kelimelik karşılığı yoktur; „hani şu bildiğimiz masa“ duygusunu verir. Türkçeye çevirirken çoğu zaman hiç çevrilmez: [[Der Chef ist nett.]] = „Şef iyi biri.“" },
    { k: "h", t: "Artikel ne zaman kullanılmaz?" },
    { k: "table", h: ["Durum", "Örnek", "Türkçe"], r: [
      ["Meslek", "[[Ich bin Ingenieur.]]", "Mühendisim."],
      ["Şehir ve çoğu ülke", "[[Ich wohne in Berlin.]]", "Berlin'de oturuyorum."],
      ["Sayılamayan şeyler", "[[Ich trinke Kaffee.]]", "Kahve içiyorum."],
      ["Genel anlamda çoğul", "[[Ich habe Kinder.]]", "Çocuklarım var."]
    ] },
    { k: "h", t: "Çoğul (Plural)" },
    { k: "p", t: "Türkçede çoğul kolaydır: -ler / -lar. Almancada beş farklı yol var ve maalesef kesin bir kural yok; yalnızca eğilimler var. En iyi yöntem: her ismi artikeli ve çoğuluyla birlikte öğren: [[der Tisch, die Tische]]." },
    { k: "table", h: ["Çoğul eki", "Tekil", "Çoğul", "Not"], r: [
      ["-e", "[[der Tag]]", "[[die Tage]]", "Çoğu eril isim. Bazen umlaut da gelir: [[der Stuhl]] → [[die Stühle]]"],
      ["-er", "[[das Kind]]", "[[die Kinder]]", "Birçok kısa nötr isim. a, o, u varsa umlaut alır: [[das Buch]] → [[die Bücher]]"],
      ["-n / -en", "[[die Lampe]]", "[[die Lampen]]", "Çoğu dişil isim: [[die Frau]] → [[die Frauen]]"],
      ["-s", "[[das Auto]]", "[[die Autos]]", "Yabancı kökenli kelimeler: [[das Büro]] → [[die Büros]]"],
      ["ek yok", "[[der Lehrer]]", "[[die Lehrer]]", "-er, -el, -en ile biten eril ve nötr isimler. Bazen yalnızca umlaut: [[der Bruder]] → [[die Brüder]]"]
    ] },
    { k: "rule", t: "Çoğulda belirli artikel her zaman **die**: [[die Tische]], [[die Lampen]], [[die Büros]]. Belirsiz artikelin çoğulu yoktur: [[ein Kind]] → [[Kinder]]." },
    { k: "warn", t: "Türkçede sayıdan sonra isim tekil kalır: „iki çocuk“. Almancada mutlaka çoğul olur: [[zwei Kinder]] ✔ — „zwei Kind“ ✘. Bir de dişil meslek adlarına dikkat: -in → -innen olur: [[die Kollegin]] → [[die Kolleginnen]]." },
    { k: "ex", items: [
      ["Das ist ein Laptop. Der Laptop ist neu.", "Bu bir dizüstü bilgisayar. Bilgisayar yeni."],
      ["Hier ist eine Küche. Die Küche ist klein.", "Burada bir mutfak var. Mutfak küçük."],
      ["Ich bin Ingenieur und wohne in Köln.", "Mühendisim ve Köln'de oturuyorum."],
      ["Die Kollegen sind sehr nett.", "İş arkadaşları çok nazik."],
      ["Wir haben zwei Autos.", "İki arabamız var."],
      ["Trinken Sie Kaffee oder Tee?", "Kahve mi içersiniz, çay mı?"]
    ] },
    { k: "dialog", lines: [
      ["Lena", "Das ist das Büro. Hier ist ein Tisch.", "Burası ofis. Burada bir masa var."],
      ["Burak", "Danke! Der Tisch ist groß. Und wo sind die Stühle?", "Teşekkürler! Masa büyük. Peki sandalyeler nerede?"],
      ["Lena", "Die Stühle sind dort. Und das ist eine Kaffeemaschine.", "Sandalyeler orada. Bu da bir kahve makinesi."],
      ["Burak", "Super! Die Kaffeemaschine ist wichtig.", "Harika! Kahve makinesi önemli."],
      ["Lena", "Ja! Die Kollegen trinken viel Kaffee.", "Evet! İş arkadaşları çok kahve içiyor."]
    ] }
  ],
  listening: {
    dictation: [
      ["Das ist ein Büro.", "Bu bir ofis."],
      ["Die Kinder sind hier.", "Çocuklar burada."],
      ["Ich trinke Kaffee.", "Kahve içiyorum."],
      ["Die Autos sind neu.", "Arabalar yeni."]
    ],
    dialog: {
      lines: [
        ["A", "Das ist die Wohnung. Sie hat drei Zimmer.", "Daire bu. Üç odası var."],
        ["B", "Schön! Ist das ein Balkon?", "Güzel! Bu bir balkon mu?"],
        ["A", "Ja. Der Balkon ist klein, aber sonnig.", "Evet. Balkon küçük ama güneşli."],
        ["B", "Und die Zimmer? Sind die Zimmer groß?", "Peki odalar? Odalar büyük mü?"],
        ["A", "Zwei Zimmer sind groß, ein Zimmer ist klein.", "İki oda büyük, bir oda küçük."]
      ],
      qs: [
        { q: "Dairede kaç oda var?", o: ["İki", "Üç", "Dört"], a: 1 },
        { q: "Balkon nasıl?", o: ["Küçük ama güneşli", "Büyük ve karanlık", "Dairede balkon yok"], a: 0 }
      ]
    }
  },
  speaking: {
    repeat: [
      ["Das ist ein Tisch.", "Bu bir masa."],
      ["Der Tisch ist neu.", "Masa yeni."],
      ["Ich habe zwei Kinder.", "İki çocuğum var."],
      ["Die Kolleginnen sind nett.", "(Kadın) iş arkadaşları nazik."]
    ],
    task: { prompt: "Odanda ya da masanda gördüğün üç şeyi söyle: önce belirsiz artikelle tanıt, sonra belirli artikelle bir bilgi ver.", sample: "Das ist ein Computer. Der Computer ist neu. Das ist eine Lampe. Die Lampe ist klein. Das sind Bücher. Die Bücher sind interessant." }
  },
  writing: {
    translate: [
      ["Bu bir masa.", "Das ist ein Tisch."],
      ["Masa büyük.", "Der Tisch ist groß."],
      ["Çocuklar burada.", "Die Kinder sind hier."],
      ["Ben mühendisim.", "Ich bin Ingenieur.", "Ich bin Ingenieurin."]
    ],
    task: { prompt: "Ofisini ya da odanı üç-dört cümleyle anlat: neler var, nasıllar? Belirsiz ve belirli artikeli, bir de en az bir çoğul kullan.", sample: "Das ist mein Büro. Hier ist ein Tisch. Der Tisch ist groß. Hier sind auch zwei Stühle. Die Stühle sind neu.", keys: ["ein", "der", "die"] }
  },
  questions: [
    { t: "mc", q: "Das ist ___ Tisch. (der Tisch)", o: ["ein", "eine", "die", "das"], a: 0, e: "Eril isimlerin belirsiz artikeli „ein“dir." },
    { t: "mc", q: "Das ist eine Lampe. ___ Lampe ist neu.", o: ["Der", "Die", "Das", "Ein"], a: 1, e: "Aynı lambadan ikinci kez söz ediliyor: belirli artikel, dişil → die." },
    { t: "mc", q: "„das Kind“ kelimesinin çoğulu hangisi?", o: ["die Kinde", "die Kinds", "die Kinder", "die Kinden"], a: 2, e: "Birçok kısa nötr isim -er alır: die Kinder." },
    { t: "mc", q: "Hangi cümle doğru?", o: ["Ich bin ein Ingenieur.", "Ich wohne in dem Berlin.", "Ich habe eine Zeit.", "Ich trinke Kaffee."], a: 3, e: "Sayılamayan şeyler (Kaffee) artikelsiz kullanılır; meslek, şehir ve „Zeit“ de burada artikel almaz." },
    { t: "mc", q: "Yalın halde (Nominativ) çoğul isimlerin belirli artikeli hangisidir?", o: ["die", "der", "das", "eine"], a: 0, e: "Çoğulda cins fark etmez, artikel hep „die“dir." },
    { t: "mc", q: "„ein Auto“ ifadesinin çoğulu nasıl söylenir?", o: ["eine Autos", "einen Autos", "Autos", "ein Autos"], a: 2, e: "Belirsiz artikelin çoğulu yoktur; isim artikelsiz kalır." },
    { t: "fill", q: "Das ist ___ Büro. (belirsiz artikel, das Büro)", a: ["ein"], e: "Nötr isimlerin belirsiz artikeli „ein“dir." },
    { t: "fill", q: "Hier ist ein Stuhl. ___ Stuhl ist kaputt. (belirli artikel)", a: ["Der"], e: "Bilinen şey için belirli artikel; Stuhl eril → der." },
    { t: "fill", q: "ein Buch → zwei ___ (Buch, çoğul)", a: ["Bücher"], e: "das Buch → die Bücher: -er eki ve umlaut." },
    { t: "fill", q: "die Frau → die ___ (Frau, çoğul)", a: ["Frauen"], e: "Dişil isimlerin çoğu -n / -en alır." },
    { t: "tf", q: "Almancada belirsiz artikelin (ein/eine) çoğul biçimi yoktur.", a: true, e: "ein Kind → Kinder; çoğulda isim artikelsiz kalır." },
    { t: "tf", q: "Çoğulda eril isimler „der“, dişil isimler „die“ artikelini alır.", a: false, e: "Çoğulda bütün isimlerin artikeli „die“dir." },
    { t: "tf", q: "„Ich wohne in Berlin“ cümlesi doğrudur; şehir adlarının önüne artikel gelmez.", a: true, e: "Şehirler ve çoğu ülke artikelsiz kullanılır." },
    { t: "order", a: "Die Büros sind sehr groß.", tr: "Ofisler çok büyük.", e: "Çoğul: das Büro → die Büros, fiil de çoğul (sind)." },
    { t: "order", a: "Ich habe zwei Brüder und eine Schwester.", tr: "İki erkek kardeşim ve bir kız kardeşim var.", alt: ["Ich habe eine Schwester und zwei Brüder."], e: "Sayıdan sonra çoğul gelir: zwei Brüder." },
    { t: "match", p: [["der Tag", "die Tage"], ["das Kind", "die Kinder"], ["die Frau", "die Frauen"], ["das Auto", "die Autos"]], e: "Dört farklı çoğul eki: -e, -er, -en, -s." }
  ]
});
