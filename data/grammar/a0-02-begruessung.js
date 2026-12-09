DE.addLesson({
  id: "a0-02-begruessung",
  level: "A0",
  title: "Selamlaşma ve Tanışma",
  titleDe: "Begrüßung und Vorstellung",
  summary: "Selam ver, adını ve nereli olduğunu söyle, hal hatır sor; du ile Sie farkına ilk bakış.",
  minutes: 12,
  sections: [
    { k: "p", t: "Türkçede sabah „Günaydın“, akşam „İyi akşamlar“ deriz; Almancada da selam günün saatine göre değişir. Tanıdık bir şey daha var: Türkçedeki **sen / siz** ayrımı Almancada da aynen var: [[du]] ve [[Sie]]. Yani mantığı zaten biliyorsun, sadece kelimeleri öğreneceksin." },
    { k: "h", t: "Selamlaşma ve vedalaşma" },
    { k: "table", h: ["Almanca", "Türkçe", "Ne zaman?"], r: [
      ["[[Hallo!]]", "Merhaba!", "Her saatte, samimi."],
      ["[[Guten Morgen!]]", "Günaydın!", "Sabah, yaklaşık 11'e kadar."],
      ["[[Guten Tag!]]", "İyi günler!", "Gün içinde, resmi. Karşılaşınca."],
      ["[[Guten Abend!]]", "İyi akşamlar!", "Akşam 18'den sonra. Karşılaşınca."],
      ["[[Gute Nacht!]]", "İyi geceler!", "Gece ayrılırken, yatmadan önce."],
      ["[[Tschüss!]]", "Hoşça kal! / Görüşürüz!", "Samimi veda."],
      ["[[Auf Wiedersehen!]]", "Hoşça kalın! / Görüşmek üzere!", "Resmi veda."],
      ["[[Bis morgen!]]", "Yarın görüşürüz!", "İş yerinde çok duyarsın."]
    ] },
    { k: "warn", t: "Türkçede „İyi günler“i ayrılırken de söyleriz. Almancada [[Guten Tag!]] ve [[Guten Abend!]] **yalnızca karşılaşınca** söylenir. Ayrılırken [[Auf Wiedersehen!]] ya da [[Tschüss!]] de. [[Gute Nacht!]] ise sadece gece vedalaşırken kullanılır." },
    { k: "h", t: "du mu, Sie mi?" },
    { k: "tip", t: "[[du]] = sen, [[Sie]] = siz (resmi). Bürgeramt'ta, doktorda, müşteriyle ve şefinle [[Sie]] kullan. İş arkadaşları çoğu zaman birbirine „du“ der; emin değilsen „Sie“ ile başla. Resmi hitapta [[Herr]] / [[Frau]] + **soyadı** söylenir: [[Herr Kaya]], [[Frau Schmidt]]. Türkçedeki „Burak Bey“ gibi adla değil!" },
    { k: "h", t: "Tanışma soruları" },
    { k: "table", h: ["Türkçe", "Samimi (du)", "Resmi (Sie)"], r: [
      ["Adın ne?", "[[Wie heißt du?]]", "[[Wie heißen Sie?]]"],
      ["Nasılsın?", "[[Wie geht's?]] / [[Wie geht es dir?]]", "[[Wie geht es Ihnen?]]"],
      ["Ya sen? (hal hatırdan sonra)", "[[Und dir?]]", "[[Und Ihnen?]]"],
      ["Nerelisin?", "[[Woher kommst du?]]", "[[Woher kommen Sie?]]"]
    ] },
    { k: "rule", t: "Cevap kalıpları: **Ich heiße + ad** · **Ich komme aus + ülke / şehir** → [[Ich heiße Burak.]] [[Ich komme aus der Türkei.]] [[Ich komme aus Izmir.]]" },
    { k: "tip", t: "„Nasılsın?“ sorusuna cevaplar: [[Sehr gut.]] (çok iyi) · [[Danke, gut.]] (teşekkürler, iyiyim) · [[Es geht.]] (eh işte) · [[Nicht so gut.]] (pek iyi değil). Hal hatırı geri sorarken [[Und dir?]] / [[Und Ihnen?]] dersin. Diğer sorulardan sonra ise [[Und du?]] / [[Und Sie?]] gelir: [[Ich heiße Burak. Und du?]]" },
    { k: "h", t: "Sihirli kelimeler" },
    { k: "p", t: "Üç kelimeyle Almanya'da çok yol alırsın. [[Danke!]] = teşekkürler; daha güçlüsü [[Vielen Dank!]]. [[Bitte!]] üç iş görür: „lütfen“, „rica ederim“ ve bir şey uzatırken „buyurun“. [[Entschuldigung!]] ise hem birine seslenirken „affedersiniz“ hem de „özür dilerim“ demektir." },
    { k: "ex", items: [
      ["Guten Morgen, Frau Schmidt!", "Günaydın, Bayan Schmidt!"],
      ["Hallo, ich heiße Burak.", "Merhaba, benim adım Burak."],
      ["Wie geht es Ihnen, Herr Kaya?", "Nasılsınız, Bay Kaya?"],
      ["Danke, gut. Und dir?", "Teşekkürler, iyiyim. Ya sen?"],
      ["Ich komme aus der Türkei.", "Türkiye'den geliyorum."],
      ["Entschuldigung, wie heißen Sie?", "Affedersiniz, adınız ne?"],
      ["Tschüss, bis morgen!", "Hoşça kal, yarın görüşürüz!"]
    ] },
    { k: "dialog", lines: [
      ["Lena", "Hallo! Ich heiße Lena. Wie heißt du?", "Merhaba! Benim adım Lena. Senin adın ne?"],
      ["Burak", "Hallo, Lena! Ich heiße Burak.", "Merhaba Lena! Benim adım Burak."],
      ["Lena", "Woher kommst du, Burak?", "Nerelisin Burak?"],
      ["Burak", "Ich komme aus der Türkei, aus Izmir.", "Türkiye'den, İzmir'den geliyorum."],
      ["Lena", "Schön! Und wie geht's?", "Ne güzel! Peki nasılsın?"],
      ["Burak", "Danke, gut. Und dir?", "Teşekkürler, iyiyim. Ya sen?"]
    ] }
  ],
  listening: {
    dictation: [
      ["Guten Morgen, Herr Kaya!", "Günaydın, Bay Kaya!"],
      ["Wie heißen Sie?", "Adınız ne?"],
      ["Ich komme aus der Türkei.", "Türkiye'den geliyorum."],
      ["Danke, gut. Und Ihnen?", "Teşekkürler, iyiyim. Ya siz?"]
    ],
    dialog: {
      lines: [
        ["A", "Guten Tag! Ich heiße Schmidt. Wie heißen Sie?", "İyi günler! Benim adım Schmidt. Sizin adınız ne?"],
        ["B", "Guten Tag, Frau Schmidt. Ich heiße Burak Kaya.", "İyi günler, Bayan Schmidt. Benim adım Burak Kaya."],
        ["A", "Woher kommen Sie, Herr Kaya?", "Nerelisiniz, Bay Kaya?"],
        ["B", "Ich komme aus Ankara.", "Ankara'dan geliyorum."],
        ["A", "Und wie geht es Ihnen?", "Peki nasılsınız?"],
        ["B", "Danke, sehr gut.", "Teşekkürler, çok iyiyim."]
      ],
      qs: [
        { q: "Bay Kaya nereden geliyor?", o: ["İzmir'den", "Ankara'dan", "Berlin'den"], a: 1 },
        { q: "Bay Kaya nasıl?", o: ["Çok iyi", "Eh işte", "Pek iyi değil"], a: 0 }
      ]
    }
  },
  speaking: {
    repeat: [
      ["Guten Tag, ich heiße Burak Kaya.", "İyi günler, benim adım Burak Kaya."],
      ["Wie geht es Ihnen?", "Nasılsınız?"],
      ["Ich komme aus der Türkei.", "Türkiye'den geliyorum."],
      ["Tschüss, bis morgen!", "Hoşça kal, yarın görüşürüz!"]
    ],
    task: { prompt: "Yeni bir iş arkadaşınla tanışıyorsun: selam ver, adını ve nereden geldiğini söyle, sonra onun adını ve nasıl olduğunu sor.", sample: "Hallo! Ich heiße Burak. Ich komme aus der Türkei. Wie heißt du? Wie geht's?" }
  },
  writing: {
    translate: [
      ["Adın ne?", "Wie heißt du?", "Wie ist dein Name?"],
      ["Nasılsınız? (resmi)", "Wie geht es Ihnen?", "Wie geht's Ihnen?"],
      ["Türkiye'den geliyorum.", "Ich komme aus der Türkei."],
      ["Teşekkürler, iyiyim. Ya sen?", "Danke, gut. Und dir?", "Danke, mir geht es gut. Und dir?", "Danke, mir geht's gut. Und dir?"]
    ],
    task: { prompt: "Yeni şefine kısa bir tanışma mesajı yaz: resmi selam ver, adını ve nereden geldiğini yaz, ona nasıl olduğunu sor.", sample: "Guten Tag, Frau Schmidt! Ich heiße Burak Kaya. Ich komme aus der Türkei. Wie geht es Ihnen?", keys: ["heiße", "komme", "ihnen"] }
  },
  questions: [
    { t: "mc", q: "Sabah 8'de ofise girdin. Ne dersin?", o: ["Guten Morgen!", "Guten Abend!", "Gute Nacht!", "Auf Wiedersehen!"], a: 0, e: "Sabah selamı „Guten Morgen!“dir." },
    { t: "mc", q: "Tanımadığın bir yetişkine adını nasıl sorarsın?", o: ["Wie heißt du?", "Wie heißen Sie?", "Wie geht es Ihnen?", "Woher kommst du?"], a: 1, e: "Resmi hitapta „Sie“ kullanılır: Wie heißen Sie?" },
    { t: "mc", q: "„Wie geht's?“ sorusuna hangi cevap uygundur?", o: ["Ich heiße Burak.", "Ich komme aus Izmir.", "Danke, gut.", "Auf Wiedersehen!"], a: 2, e: "„Wie geht's?“ = Nasılsın? Cevap: Danke, gut." },
    { t: "mc", q: "İş arkadaşın „Danke!“ dedi. „Rica ederim“ anlamında ne dersin?", o: ["Entschuldigung!", "Hallo!", "Tschüss!", "Bitte!"], a: 3, e: "„Bitte“ hem „lütfen“ hem „rica ederim“ demektir." },
    { t: "mc", q: "Woher ___ du?", o: ["heißt", "kommst", "geht", "kommen"], a: 1, e: "„Nerelisin?“ sorusu kommen fiiliyle kurulur: du kommst." },
    { t: "mc", q: "Resmi bir toplantıdan ayrılıyorsun. Ne dersin?", o: ["Guten Tag!", "Guten Morgen!", "Auf Wiedersehen!", "Hallo!"], a: 2, e: "„Guten Tag“ yalnızca karşılaşınca söylenir; resmi veda „Auf Wiedersehen“dir." },
    { t: "fill", q: "Ich ___ Burak. (heißen)", a: ["heiße", "heisse"], e: "Adını söylerken: Ich heiße + ad." },
    { t: "fill", q: "Ich komme ___ der Türkei. (Türkçedeki -den / -dan)", a: ["aus"], e: "Nereli olduğunu „aus“ ile söylersin: aus der Türkei." },
    { t: "fill", q: "Wie geht es ___? (resmi hitap: size)", a: ["Ihnen"], e: "Resmi hal hatır sorusu: Wie geht es Ihnen?" },
    { t: "fill", q: "Danke, gut. Und ___? (samimi: ya sen?)", a: ["dir"], e: "„Wie geht's?“ sorusunu geri sorarken „Und dir?“ denir, „Und du?“ değil." },
    { t: "tf", q: "„Guten Tag!“ Türkçedeki „İyi günler!“ gibi ayrılırken de söylenir.", a: false, e: "„Guten Tag“ yalnızca karşılaşınca söylenir; ayrılırken „Auf Wiedersehen“ ya da „Tschüss“ denir." },
    { t: "tf", q: "Şefine veya bir müşteriye, emin değilsen önce „Sie“ diye hitap edersin.", a: true, e: "Resmi ortamda ve tanımadığın yetişkinlerle güvenli seçim „Sie“dir." },
    { t: "tf", q: "„Wie heißt du?“ resmi bir sorudur.", a: false, e: "„du“ samimi hitaptır; resmisi „Wie heißen Sie?“ olur." },
    { t: "order", a: "Ich komme aus der Türkei.", tr: "Türkiye'den geliyorum.", alt: ["Aus der Türkei komme ich."], e: "Kalıp: Ich komme aus + ülke." },
    { t: "order", a: "Und wie geht es Ihnen?", tr: "Peki siz nasılsınız?", e: "Resmi hal hatır sorusu: Wie geht es Ihnen?" },
    { t: "match", p: [["Guten Morgen!", "Günaydın!"], ["Tschüss!", "Hoşça kal!"], ["Entschuldigung!", "Affedersiniz!"], ["Danke!", "Teşekkürler!"]], e: "Günlük hayatın en temel dört sözü." }
  ]
});
