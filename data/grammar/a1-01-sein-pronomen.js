DE.addLesson({
  id: "a1-01-sein-pronomen",
  level: "A1",
  title: "Kişi Zamirleri ve „sein“ Fiili",
  titleDe: "Personalpronomen und das Verb „sein“",
  summary: "Ben, sen, o… ve Almancanın en önemli fiili: sein (olmak).",
  minutes: 12,
  sections: [
    { k: "p", t: "Türkçede „Ben öğrenciyim“ derken **-yim** ekini kullanırız. Almancada ek yok; onun yerine ayrı bir fiil var: [[sein]] (olmak). Kim olduğunu, nereli olduğunu, nasıl olduğunu hep bu fiille söylersin." },
    { k: "h", t: "Kişi zamirleri" },
    { k: "table", h: ["Almanca", "Türkçe", "Not"], r: [
      ["[[ich]]", "ben", "Cümle ortasında küçük harfle yazılır."],
      ["[[du]]", "sen", "Arkadaş, aile, çocuklar için."],
      ["[[er]] / [[sie]] / [[es]]", "o", "er: erkek · sie: kadın · es: nötr"],
      ["[[wir]]", "biz", ""],
      ["[[ihr]]", "siz (çoğul, samimi)", "Birden fazla arkadaşa."],
      ["[[sie]]", "onlar", ""],
      ["[[Sie]]", "siz (resmi)", "Tanımadığın yetişkinler, resmi ortam. Her zaman büyük S."]
    ] },
    { k: "tip", t: "Türkçedeki tek „o“ Almancada üçe ayrılır: [[er]], [[sie]], [[es]]. Hangisini kullanacağını ismin artikeli belirler: der → er, die → sie, das → es." },
    { k: "h", t: "„sein“ fiilinin çekimi" },
    { k: "table", h: ["Zamir", "sein", "Örnek", "Türkçe"], r: [
      ["ich", "**bin**", "[[Ich bin Burak.]]", "Ben Burak'ım."],
      ["du", "**bist**", "[[Du bist nett.]]", "Sen naziksin."],
      ["er / sie / es", "**ist**", "[[Sie ist Ärztin.]]", "O (kadın) doktor."],
      ["wir", "**sind**", "[[Wir sind müde.]]", "Biz yorgunuz."],
      ["ihr", "**seid**", "[[Ihr seid früh.]]", "Siz erkencisiniz."],
      ["sie / Sie", "**sind**", "[[Sind Sie Herr Kaya?]]", "Siz Bay Kaya mısınız?"]
    ] },
    { k: "rule", t: "Kalıp: **Zamir + sein + bilgi** → [[Ich bin müde.]] Soru sorarken fiil başa geçer: [[Bist du müde?]]" },
    { k: "warn", t: "Meslek söylerken artikel kullanılmaz: [[Ich bin Ingenieur.]] ✔ — „Ich bin ein Ingenieur“ ✘. Ayrıca [[sie]] (o/onlar) ile [[Sie]] (siz) aynı okunur; farkı fiilden ve büyük harften anlarsın." },
    { k: "ex", items: [
      ["Ich bin neu hier.", "Burada yeniyim."],
      ["Woher bist du?", "Nerelisin?"],
      ["Er ist mein Kollege.", "O benim iş arkadaşım."],
      ["Wir sind aus der Türkei.", "Biz Türkiye'deniz."],
      ["Sind Sie Frau Müller?", "Siz Bayan Müller misiniz?"]
    ] },
    { k: "dialog", lines: [
      ["A", "Hallo! Bist du neu hier?", "Merhaba! Burada yeni misin?"],
      ["B", "Ja, ich bin Burak. Und du?", "Evet, ben Burak. Ya sen?"],
      ["A", "Ich bin Lena. Woher bist du?", "Ben Lena. Nerelisin?"],
      ["B", "Ich bin aus der Türkei. Ich bin Ingenieur.", "Türkiye'denim. Mühendisim."]
    ] }
  ],
  listening: {
    dictation: [
      ["Ich bin Ingenieur.", "Ben mühendisim."],
      ["Bist du müde?", "Yorgun musun?"],
      ["Wir sind aus der Türkei.", "Biz Türkiye'deniz."],
      ["Sie ist meine Kollegin.", "O benim iş arkadaşım (kadın)."]
    ],
    dialog: {
      lines: [
        ["A", "Guten Tag! Sind Sie Herr Demir?", "İyi günler! Siz Bay Demir misiniz?"],
        ["B", "Ja, das bin ich. Und Sie sind Frau Schmidt?", "Evet, benim. Siz de Bayan Schmidt misiniz?"],
        ["A", "Genau. Sind Sie neu in Berlin?", "Aynen. Berlin'de yeni misiniz?"],
        ["B", "Ja, ich bin seit Montag hier.", "Evet, pazartesiden beri buradayım."]
      ],
      qs: [
        { q: "Konuşma resmi mi, samimi mi?", o: ["Resmi (Sie)", "Samimi (du)", "Anlaşılmıyor"], a: 0 },
        { q: "Bay Demir ne zamandan beri Berlin'de?", o: ["Dünden beri", "Pazartesiden beri", "Bir yıldır"], a: 1 }
      ]
    }
  },
  speaking: {
    repeat: [
      ["Ich bin Burak.", "Ben Burak'ım."],
      ["Ich bin aus der Türkei.", "Türkiye'denim."],
      ["Bist du auch neu hier?", "Sen de burada yeni misin?"],
      ["Wir sind Kollegen.", "Biz iş arkadaşıyız."]
    ],
    task: { prompt: "Kendini yüksek sesle tanıt: adın, nereli olduğun ve mesleğin.", sample: "Ich bin Burak. Ich bin aus der Türkei. Ich bin Ingenieur." }
  },
  writing: {
    translate: [
      ["Ben yorgunum.", "Ich bin müde."],
      ["Sen yeni misin?", "Bist du neu?"],
      ["Biz Türkiye'deniz.", "Wir sind aus der Türkei.", "Wir kommen aus der Türkei."],
      ["Siz Bay Kaya mısınız?", "Sind Sie Herr Kaya?"]
    ],
    task: { prompt: "Üç cümleyle kendini tanıt: kim olduğun, nereli olduğun, mesleğin.", sample: "Ich bin Burak. Ich bin aus der Türkei. Ich bin Ingenieur.", keys: ["bin", "aus"] }
  },
  questions: [
    { t: "mc", q: "___ bin neu hier.", o: ["Ich", "Du", "Er", "Wir"], a: 0, e: "„bin“ yalnızca „ich“ ile kullanılır." },
    { t: "mc", q: "Du ___ sehr nett.", o: ["bin", "bist", "ist", "seid"], a: 1, e: "du → bist." },
    { t: "mc", q: "Anna ___ Lehrerin.", o: ["bist", "sind", "ist", "bin"], a: 2, e: "Anna = sie (tekil) → ist." },
    { t: "mc", q: "Wir ___ aus Ankara.", o: ["sind", "seid", "ist", "bin"], a: 0, e: "wir → sind." },
    { t: "mc", q: "Resmi bir ortamda tanımadığın bir yetişkine hangi zamirle hitap edersin?", o: ["du", "ihr", "Sie", "er"], a: 2, e: "Resmi hitap her zaman büyük harfle „Sie“." },
    { t: "mc", q: "Hangi cümle doğru?", o: ["Ich bin ein Ingenieur.", "Ich bin Ingenieur.", "Ich bist Ingenieur.", "Ich ist Ingenieur."], a: 1, e: "Meslek söylerken artikel kullanılmaz ve ich → bin." },
    { t: "fill", q: "Ihr ___ sehr früh. (sein)", a: ["seid"], e: "ihr → seid." },
    { t: "fill", q: "___ du müde? (sein)", a: ["Bist"], e: "Soruda fiil başa geçer: Bist du …?" },
    { t: "fill", q: "Er ___ mein Kollege. (sein)", a: ["ist"], e: "er → ist." },
    { t: "fill", q: "Das Kind ist klein. ___ ist drei Jahre alt. (zamir)", a: ["Es"], e: "das Kind → es." },
    { t: "tf", q: "„sie sind“ hem „onlar …“ hem de (büyük S ile) „siz …“ anlamına gelebilir.", a: true, e: "sie sind = onlar; Sie sind = siz (resmi)." },
    { t: "tf", q: "„ich“ zamiri cümle ortasında da her zaman büyük harfle yazılır.", a: false, e: "İngilizcedeki „I“nin aksine „ich“ küçük yazılır; yalnızca cümle başında büyük olur." },
    { t: "tf", q: "„Wir seid müde“ doğru bir cümledir.", a: false, e: "wir → sind. „seid“ yalnızca „ihr“ ile kullanılır." },
    { t: "order", a: "Ich bin aus der Türkei.", tr: "Türkiye'denim.", alt: ["Aus der Türkei bin ich."], e: "Zamir + sein + bilgi." },
    { t: "order", a: "Sind Sie neu in Berlin?", tr: "Berlin'de yeni misiniz?", alt: ["Sind Sie in Berlin neu?"], e: "Evet/hayır sorusunda fiil başta." },
    { t: "match", p: [["ich", "bin"], ["du", "bist"], ["er", "ist"], ["ihr", "seid"]], e: "sein fiilinin çekimi." }
  ]
});
