/* Veri kayıt noktası — tüm içerik dosyaları bu fonksiyonlarla kendini ekler. */
(function () {
  var DE = (window.DE = window.DE || {});
  DE.lessons = {};      // id -> ders
  DE.vocab = [];        // kelime konuları
  DE.phrases = [];      // kalıp cümle kategorileri
  DE.abbr = [];         // kısaltma grupları
  DE.addLesson = function (l) { DE.lessons[l.id] = l; };
  DE.addVocab = function (v) { DE.vocab.push(v); };
  DE.addPhrases = function (p) { DE.phrases.push(p); };
  DE.addAbbr = function (a) { DE.abbr.push(a); };

  /* Müfredat: seviye -> ünite -> ders kimlikleri. Her ünitenin sonunda 50 soruluk birleşik sınav var. */
  DE.levels = [
    { id: "A0", name: "A0 · Sıfırdan Başlangıç", color: "#83D7EA", fg: "#1c2c5c", desc: "Alfabe, selamlaşma, sayılar: ilk temas." },
    { id: "A1", name: "A1 · Temel", color: "#66B2D5", fg: "#1c2c5c", desc: "Basit cümleler kur, kendini anlat, günlük ihtiyaçlarını karşıla." },
    { id: "A2", name: "A2 · Temel Üstü", color: "#4688BD", fg: "#fff", desc: "Geçmişi anlat, cümleleri bağla, nazikçe rica et." },
    { id: "B1", name: "B1 · Orta", color: "#3B6AA6", desc: "Bağımsız konuş: fikir bildir, anlat, tarif et." },
    { id: "B2", name: "B2 · Orta Üstü", color: "#304B8E", desc: "Akıcı ve doğal: iş hayatı, karmaşık yapılar." },
    { id: "C1", name: "C1 · İleri", color: "#1F3268", desc: "Akademik ve profesyonel düzeyde ustalık." }
  ];

  DE.units = [
    { id: "a0-u1", level: "A0", title: "İlk Adımlar", lessons: ["a0-01-alphabet", "a0-02-begruessung", "a0-03-zahlen", "a0-04-artikel", "a0-05-zeit"] },

    { id: "a1-u1", level: "A1", title: "Temel Cümle", lessons: ["a1-01-sein-pronomen", "a1-02-praesens", "a1-03-satzbau-fragen", "a1-04-negation"] },
    { id: "a1-u2", level: "A1", title: "İsimler ve Haller", lessons: ["a1-05-artikel-plural", "a1-06-akkusativ", "a1-07-dativ", "a1-08-possessiv", "a1-09-unregelmaessig"] },
    { id: "a1-u3", level: "A1", title: "Fiiller ve Edatlar", lessons: ["a1-10-modalverben", "a1-11-trennbar", "a1-12-imperativ", "a1-13-praepositionen", "a1-14-perfekt-intro"] },

    { id: "a2-u1", level: "A2", title: "Geçmiş Zaman", lessons: ["a2-01-perfekt", "a2-02-praeteritum-basis", "a2-03-reflexiv"] },
    { id: "a2-u2", level: "A2", title: "Cümleleri Bağlama", lessons: ["a2-04-nebensatz", "a2-05-konnektoren", "a2-06-wechselpraep", "a2-07-dativ-akkusativ"] },
    { id: "a2-u3", level: "A2", title: "Sıfatlar ve Nezaket", lessons: ["a2-08-komparativ", "a2-09-adjektivdeklination-1", "a2-10-futur-werden", "a2-11-konjunktiv2-hoeflich", "a2-12-indirekte-fragen"] },

    { id: "b1-u1", level: "B1", title: "Anlatma ve Tarif Etme", lessons: ["b1-01-praeteritum", "b1-02-plusquamperfekt-temporal", "b1-03-relativsatz", "b1-04-genitiv"] },
    { id: "b1-u2", level: "B1", title: "Edilgen ve Varsayım", lessons: ["b1-05-passiv", "b1-06-konjunktiv2-irreal", "b1-07-infinitiv-zu", "b1-08-verben-praep"] },
    { id: "b1-u3", level: "B1", title: "İnce Ayar", lessons: ["b1-09-adjektivdeklination-2", "b1-10-konzessiv-konsekutiv", "b1-11-n-deklination", "b1-12-lassen-futur"] },

    { id: "b2-u1", level: "B2", title: "Edilgen ve Dolaylı Anlatım", lessons: ["b2-01-passiv-modal-zustand", "b2-02-passiversatz", "b2-03-konjunktiv2-vergangenheit", "b2-04-konjunktiv1"] },
    { id: "b2-u2", level: "B2", title: "Karmaşık Yapılar", lessons: ["b2-05-relativsatz-2", "b2-06-partizip-adjektiv", "b2-07-nominalisierung", "b2-08-zweiteilige-konnektoren"] },
    { id: "b2-u3", level: "B2", title: "Doğal ve Akıcı Almanca", lessons: ["b2-09-modalpartikeln", "b2-10-vermutung-futur2", "b2-11-nomen-verb"] },

    { id: "c1-u1", level: "C1", title: "Akademik ve Resmi Dil", lessons: ["c1-01-nominalstil", "c1-02-partizipialattribute", "c1-03-gerundivum"] },
    { id: "c1-u2", level: "C1", title: "İnce Anlamlar", lessons: ["c1-04-subjektive-modalverben", "c1-05-konjunktiv-fortgeschritten", "c1-06-konnektoren-c1"] },
    { id: "c1-u3", level: "C1", title: "Üslup Ustalığı", lessons: ["c1-07-wortstellung", "c1-08-praepositionen-gehoben", "c1-09-stil-register"] }
  ];
})();
