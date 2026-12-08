DE.addLesson({
  id: "a1-08-possessiv",
  level: "A1",
  title: "İyelik: mein, dein, sein, ihr…",
  titleDe: "Possessivartikel",
  summary: "Benim, senin, onun… Almancada iyelik ekle değil, ismin önündeki küçük bir kelimeyle söylenir.",
  minutes: 12,
  sections: [
    { k: "p", t: "Türkçede sahipliği ekle gösteririz: araba**m**, araba**n**, araba**sı**. Almancada ek yoktur; ismin önüne ayrı bir kelime gelir: [[mein Auto]], [[dein Auto]]. Bu kelimeler artikelin yerini alır, yani ayrıca der/die/das kullanılmaz." },
    { k: "table", h: ["Zamir", "İyelik", "Örnek", "Türkçe"], r: [
      ["ich", "**mein**", "[[mein Name]]", "benim adım"],
      ["du", "**dein**", "[[dein Büro]]", "senin ofisin"],
      ["er", "**sein**", "[[sein Auto]]", "onun (erkek) arabası"],
      ["sie", "**ihr**", "[[ihr Auto]]", "onun (kadın) arabası"],
      ["es", "**sein**", "[[sein Zimmer]]", "onun (örn. çocuğun) odası"],
      ["wir", "**unser**", "[[unser Chef]]", "bizim şefimiz"],
      ["ihr", "**euer**", "[[euer Team]]", "sizin ekibiniz"],
      ["sie", "**ihr**", "[[ihr Haus]]", "onların evi"],
      ["Sie", "**Ihr**", "[[Ihr Termin]]", "sizin (resmi) randevunuz"]
    ] },
    { k: "tip", t: "Türkçedeki tek „onun“ Almancada ikiye ayrılır. Sahip erkekse (ya da nötrse) [[sein]], kadınsa [[ihr]]: Burak → [[sein Bruder]], Lena → [[ihr Bruder]]. Hep şunu sor: **sahip kim?**" },
    { k: "h", t: "Ekler: ein / kein ile aynı" },
    { k: "table", h: ["İsim", "Nominativ", "Akkusativ"], r: [
      ["eril (der)", "[[mein Bruder]]", "[[meinen Bruder]]"],
      ["dişil (die)", "[[meine Schwester]]", "[[meine Schwester]]"],
      ["nötr (das)", "[[mein Auto]]", "[[mein Auto]]"],
      ["çoğul", "[[meine Kinder]]", "[[meine Kinder]]"]
    ] },
    { k: "rule", t: "İki adım: **1)** Sahip kim? → kelimeyi seç (mein, sein, ihr…). **2)** Sahip olunan isim hangi cinste, hangi durumda? → eki seç. Dişil ve çoğul: **-e**; eril Akkusativ: **-en**. Örnek: [[Ich besuche meinen Bruder und meine Schwester.]]" },
    { k: "warn", t: "Ek, sahibe göre değil **isme** göre gelir: [[seine Mutter]] (onun, erkeğin annesi) — sahip erkek ama Mutter dişil, bu yüzden -e. Sık hata: „mein Frau“ ✘ → [[meine Frau]] ✔. Bir de: [[euer]] ek alınca bir e düşer: [[eure Kollegin]]." },
    { k: "h", t: "Dativ'de (kısaca)" },
    { k: "p", t: "Dativ ekleri de ein ile aynıdır: **-em / -er / -em**, çoğulda **-en**. En çok edatlardan sonra görürsün: [[mit meinem Bruder]] · [[mit meiner Schwester]] · [[bei meinen Eltern]]." },
    { k: "ex", items: [
      ["Das ist meine Kollegin Lena.", "Bu, iş arkadaşım Lena."],
      ["Wie ist Ihr Name?", "Adınız nedir?"],
      ["Ich suche meinen Schlüssel.", "Anahtarımı arıyorum."],
      ["Burak und seine Frau wohnen in Köln.", "Burak ve eşi Köln'de oturuyor."],
      ["Lena besucht ihren Bruder.", "Lena erkek kardeşini ziyaret ediyor."],
      ["Unsere Chefin ist sehr nett.", "(Kadın) şefimiz çok nazik."],
      ["Wo ist euer Büro?", "Ofisiniz nerede?"]
    ] },
    { k: "dialog", lines: [
      ["Lena", "Ist das deine Familie?", "Bu senin ailen mi?"],
      ["Burak", "Ja. Das ist meine Frau und das sind unsere Kinder.", "Evet. Bu eşim, bunlar da çocuklarımız."],
      ["Lena", "Schön! Und wer ist das? Dein Bruder?", "Ne güzel! Peki bu kim? Erkek kardeşin mi?"],
      ["Burak", "Nein, das ist mein Freund Emre. Seine Frau kommt aus Hamburg.", "Hayır, bu arkadaşım Emre. Eşi Hamburglu."],
      ["Lena", "Und wo wohnen deine Eltern?", "Peki annenle baban nerede oturuyor?"],
      ["Burak", "Meine Eltern wohnen in Ankara.", "Annemle babam Ankara'da oturuyor."]
    ] }
  ],
  listening: {
    dictation: [
      ["Das ist mein Bruder.", "Bu benim erkek kardeşim."],
      ["Wie ist Ihr Name?", "Adınız nedir?"],
      ["Ich suche meinen Schlüssel.", "Anahtarımı arıyorum."],
      ["Unsere Chefin ist nett.", "(Kadın) şefimiz nazik."]
    ],
    dialog: {
      lines: [
        ["A", "Guten Tag. Wie ist Ihr Name, bitte?", "İyi günler. Adınız nedir, lütfen?"],
        ["B", "Mein Name ist Burak Kaya.", "Adım Burak Kaya."],
        ["A", "Und Ihre Adresse?", "Peki adresiniz?"],
        ["B", "Meine Adresse ist Gartenstraße 12 in Köln.", "Adresim Köln'de Gartenstraße 12."],
        ["A", "Danke. Ist das Ihre Frau?", "Teşekkürler. Bu hanımefendi eşiniz mi?"],
        ["B", "Ja, das ist meine Frau. Ihr Name ist Elif.", "Evet, eşim. Adı Elif."]
      ],
      qs: [
        { q: "Burak hangi şehirde oturuyor?", o: ["Köln", "Berlin", "Hamburg"], a: 0 },
        { q: "Elif kim?", o: ["Burak'ın kız kardeşi", "Memurun eşi", "Burak'ın eşi"], a: 2 }
      ]
    }
  },
  speaking: {
    repeat: [
      ["Mein Name ist Burak Kaya.", "Adım Burak Kaya."],
      ["Das ist meine Frau.", "Bu benim eşim."],
      ["Wo ist dein Büro?", "Ofisin nerede?"],
      ["Ihr Auto ist neu.", "Onun (kadın) arabası yeni."]
    ],
    task: { prompt: "Aileni ya da ekibini tanıt: en az üç kişiden söz et ve iyelik kelimelerini kullan (mein/meine, sein/ihr).", sample: "Das ist meine Familie. Mein Bruder heißt Emre. Seine Frau heißt Anna. Meine Schwester wohnt in Izmir. Ihr Mann ist Lehrer." }
  },
  writing: {
    translate: [
      ["Bu benim eşim (kadın).", "Das ist meine Frau."],
      ["Adınız nedir? (resmi)", "Wie ist Ihr Name?", "Wie heißen Sie?"],
      ["Anahtarımı arıyorum.", "Ich suche meinen Schlüssel."],
      ["Onun (kadın) erkek kardeşi Berlin'de oturuyor.", "Ihr Bruder wohnt in Berlin."]
    ],
    task: { prompt: "Ailen hakkında dört cümle yaz: kimler var, adları ne, nerede oturuyorlar?", sample: "Meine Eltern wohnen in Ankara. Mein Bruder heißt Emre. Seine Frau heißt Anna. Ihre Kinder sind noch klein.", keys: ["mein", "heißt"] }
  },
  questions: [
    { t: "mc", q: "Das ist ___ Schwester. (ich)", o: ["mein", "meine", "meinen", "meinem"], a: 1, e: "Schwester dişil → meine." },
    { t: "mc", q: "Lena hat einen Bruder. ___ Bruder heißt Tom.", o: ["Sein", "Seine", "Ihr", "Ihre"], a: 2, e: "Sahip Lena (kadın) → ihr; Bruder eril, Nominativ → ek yok." },
    { t: "mc", q: "Burak sucht ___ Schlüssel. (er)", o: ["seinen", "sein", "ihren", "seine"], a: 0, e: "Sahip erkek → sein; Schlüssel eril ve Akkusativ → seinen." },
    { t: "mc", q: "Resmi hitapta „sizin arabanız“ nasıl denir?", o: ["dein Auto", "euer Auto", "sein Auto", "Ihr Auto"], a: 3, e: "Resmi „Sie“nin iyeliği büyük harfle „Ihr“dir." },
    { t: "mc", q: "Wir haben ein Büro. ___ Büro ist klein.", o: ["Unsere", "Unser", "Unseren", "Unserem"], a: 1, e: "Büro nötr ve Nominativ → ek yok: unser Büro." },
    { t: "mc", q: "Burak und ___ Frau wohnen in Köln.", o: ["ihre", "sein", "seine", "ihr"], a: 2, e: "Sahip Burak (erkek) → sein; Frau dişil → seine." },
    { t: "fill", q: "Wie ist ___ Name? (du)", a: ["dein"], e: "du → dein; Name eril, Nominativ → ek yok." },
    { t: "fill", q: "Das sind ___ Kinder. (ich)", a: ["meine"], e: "Çoğulda -e eki gelir: meine Kinder." },
    { t: "fill", q: "Ich besuche ___ Bruder. (ich)", a: ["meinen"], e: "besuchen Akkusativ ister; eril → meinen." },
    { t: "fill", q: "Anna und ___ Mann wohnen in Köln. (Anna'nın kocası)", a: ["ihr"], e: "Sahip kadın → ihr; Mann eril, Nominativ → ek yok." },
    { t: "tf", q: "Sahip bir kadınsa „onun“ için „ihr“ kullanılır.", a: true, e: "Lena → ihr Auto; Burak → sein Auto." },
    { t: "tf", q: "„Das ist mein Frau“ cümlesi doğrudur.", a: false, e: "Frau dişil olduğu için „meine Frau“ olmalı." },
    { t: "tf", q: "İyelik kelimesinin eki, sahibin cinsiyetine göre belirlenir.", a: false, e: "Ek, sahip olunan ismin cinsine ve durumuna göre gelir: seine Mutter." },
    { t: "order", a: "Das ist meine Kollegin aus Berlin.", tr: "Bu, Berlinli (kadın) iş arkadaşım.", e: "Kollegin dişil → meine." },
    { t: "order", a: "Ich suche meinen Schlüssel und mein Handy.", tr: "Anahtarımı ve telefonumu arıyorum.", alt: ["Ich suche mein Handy und meinen Schlüssel."], e: "Akkusativ: eril → meinen, nötr → mein." },
    { t: "match", p: [["ich", "mein"], ["du", "dein"], ["wir", "unser"], ["ihr (siz)", "euer"]], e: "Her zamirin kendi iyelik kelimesi vardır." }
  ]
});
