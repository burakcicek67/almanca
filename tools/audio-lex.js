/* Geliştirme aracı: seslendirme motorunun (Piper + eSpeak) yanlış okuduğu yazımları düzeltir.
   Ekrandaki metin değişmez; yalnızca motora verilen "okunuş" metni değişir.
   AUDIO_SAY: tam metin -> okunuş.  AUDIO_LEX: sırayla uygulanan [desen, karşılık] kuralları. */
(function () {
  "use strict";

  /* ---- sayılar ---- */
  var ONES = ["null", "ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf", "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn"];
  var TENS = ["", "", "zwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig"];
  function two(n) { if (n < 20) return n === 1 ? "eins" : ONES[n]; var t = Math.floor(n / 10), o = n % 10; return o ? ONES[o] + "und" + TENS[t] : TENS[t]; }
  var ORD = { 1: "erst", 3: "dritt", 7: "siebt", 8: "acht" };
  function ord(n, end) { var s = ORD[n] || (n < 20 ? ONES[n] + "t" : two(n) + "st"); return s + end; }
  var DIG = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun"];
  function digits(s) { return s.replace(/\d/g, function (d) { return DIG[+d] + " "; }).replace(/\s+/g, " ").trim(); }
  var MONTHS = "Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember";

  var SAY = {
    /* açılımlar (kısaltma listelerindeki "full" alanı) */
    "Stunde(n)": "Stunde, Stunden", "Minute(n)": "Minute, Minuten", "Anlage(n)": "Anlage, Anlagen", "Monatsmiete(n)": "Monatsmiete, Monatsmieten",
    "Geschäftsführer/in, Geschäftsführung": "Geschäftsführer, Geschäftsführerin, Geschäftsführung",
    "Human Resources (Personalabteilung)": "Hjumän Risohrsis, Personalabteilung",
    "Mitarbeiter/in": "Mitarbeiter, Mitarbeiterin", "Auszubildende/r": "Auszubildende, Auszubildender",
    "thanks (danke)": "Sänks, danke", "no problem (kein Problem)": "Nou Problemm, kein Problem",
    "as soon as possible": "äs suhn äs possibel", "for your information": "for juhr Informäischen", "by the way": "bai se wäi", "oh my god": "oh mai gott",
    "International Bank Account Number / Bank Identifier Code": "Internäschenel Bänk Akaunt Namber, Bänk Aidentifaier Kohd",
    "Wireless Local Area Network": "Waierless Lohkel Ärja Nettwörk", "Electronic Cash (Girocard)": "Elektronik Käsch, Schirokard",
    /* kısaltma örnekleri */
    "Lagerarbeiter (m/w/d) in Vollzeit gesucht": "Lagerarbeiter, männlich, weiblich, divers, in Vollzeit gesucht",
    "Arbeitszeit: 40 Std. pro Woche": "Arbeitszeit: 40 Stunden pro Woche", "Nur 5 Min. zum Bahnhof": "Nur 5 Minuten zum Bahnhof",
    "Sie brauchen die sog. Meldebestätigung.": "Sie brauchen die sogenannte Meldebestätigung.",
    "Die Kirche stammt aus dem 14. Jh.": "Die Kirche stammt aus dem vierzehnten Jahrhundert.",
    "Danke dir! LG Tobias": "Danke dir! Liebe Grüße, Tobias", "Bis morgen! VG Lena": "Bis morgen! Viele Grüße, Lena",
    "AW: Termin am Donnerstag": "Antwort: Termin am Donnerstag",
    "FYI: Das Meeting wurde auf 14 Uhr verschoben.": "Ef Wai Ei: Das Meeting wurde auf 14 Uhr verschoben.",
    "Wir sind ein Team mit 25 MA.": "Wir sind ein Team mit 25 Mitarbeitern.",
    "Die Beiträge zahlen AG und AN je zur Hälfte.": "Die Beiträge zahlen Arbeitgeber und Arbeitnehmer je zur Hälfte.",
    "Morgen bin ich im HO.": "Morgen bin ich im Homeoffice.",
    "Bei Fragen zur Arbeitszeit kannst du den BR ansprechen.": "Bei Fragen zur Arbeitszeit kannst du den Betriebsrat ansprechen.",
    "Bitte überweisen Sie den o. g. Betrag bis zum 15. Mai.": "Bitte überweisen Sie den oben genannten Betrag bis zum 15. Mai.",
    "Anbei der Entwurf m. d. B. u. Rückmeldung bis Freitag.": "Anbei der Entwurf mit der Bitte um Rückmeldung bis Freitag.",
    "KM 650 € + NK 180 €": "Kaltmiete 650 Euro plus Nebenkosten 180 Euro",
    "2-Zi.-Whg., 55 m², 830 € WM": "Zwei-Zimmer-Wohnung, 55 Quadratmeter, 830 Euro Warmmiete",
    "NK-Vorauszahlung: 180 € monatlich": "Nebenkosten-Vorauszahlung: 180 Euro monatlich",
    "Miete: 700 € zzgl. NK": "Miete: 700 Euro zuzüglich Nebenkosten",
    "BK 120 €, HK 80 €": "Betriebskosten 120 Euro, Heizkosten 80 Euro",
    "WM inkl. HK: 890 €": "Warmmiete inklusive Heizkosten: 890 Euro",
    "KT: 3 MM": "Kaution: 3 Monatsmieten", "Kaution 2 MM": "Kaution 2 Monatsmieten",
    "Zimmer in 3er-WG frei, 480 € warm": "Zimmer in Dreier-WG frei, 480 Euro warm",
    "Helle 2-Zi.-Whg. mit EBK und Balkon": "Helle Zwei-Zimmer-Wohnung mit Einbauküche und Balkon",
    "2 ZKB, 60 m², ab 1.6. frei": "2 Zimmer, Küche, Bad, 60 Quadratmeter, ab erstem Juni frei",
    "2-Zimmer-Wohnung": "Zwei-Zimmer-Wohnung",
    "Suche 2-Zi.-Whg. in Köln bis 900 € warm": "Suche Zwei-Zimmer-Wohnung in Köln bis 900 Euro warm",
    "3-Zi.-Whg. im EG mit Terrasse": "Drei-Zimmer-Wohnung im Erdgeschoss mit Terrasse",
    "Wohnung im 2. OG, kein Aufzug": "Wohnung im zweiten Obergeschoss, kein Aufzug",
    "TG-Stellplatz für 70 € zusätzlich": "Tiefgaragen-Stellplatz für 70 Euro zusätzlich",
    "3 ZKB mit Blk. und Keller": "3 Zimmer, Küche, Bad, mit Balkon und Keller",
    "48 qm, 12 €/qm kalt": "48 Quadratmeter, 12 Euro pro Quadratmeter kalt",
    "Nur an NR, keine Haustiere": "Nur an Nichtraucher, keine Haustiere",
    "2 MM Prov. zzgl. MwSt.": "2 Monatsmieten Provision zuzüglich Mehrwertsteuer",
    "Nur mit WBS": "Nur mit Wohnberechtigungsschein", "Gas-ZH, Bad mit Wanne": "Gas-Zentralheizung, Bad mit Wanne",
    "Tgl.-Bad mit Dusche und Wanne": "Tageslichtbad mit Dusche und Wanne",
    "Komme vllt etwas später": "Komme vielleicht etwas später", "kA, wann der Bus kommt": "Keine Ahnung, wann der Bus kommt",
    "Sorry für die späte Antwort! – kP": "Sorry für die späte Antwort! Kein Problem.",
    "Bis Samstag! GLG": "Bis Samstag! Ganz liebe Grüße", "Danke für alles, hdl": "Danke für alles, hab dich lieb",
    "Gute Besserung, dd": "Gute Besserung, drück dich", "Muss los, bb": "Muss los, bis bald", "Bin um 7 da, bs": "Bin um 7 da, bis später",
    "Bin müde, gn8": "Bin müde, gute Nacht", "Hey, wmd heute Abend?": "Hey, was machst du heute Abend?",
    "Bin heute iwie total müde": "Bin heute irgendwie total müde", "Lass uns iwann mal essen gehen": "Lass uns irgendwann mal essen gehen",
    "Hab eig keine Zeit, aber ok": "Hab eigentlich keine Zeit, aber okay", "Bin jz zu Hause": "Bin jetzt zu Hause",
    "Gehen wir zsm hin?": "Gehen wir zusammen hin?", "mMn ist das zu teuer": "Meiner Meinung nach ist das zu teuer",
    "Danke fürs Warten! – np": "Danke fürs Warten! Kein Problem.", "Sry, bin 10 Min zu spät": "Sorry, bin 10 Minuten zu spät",
    "Schönes WE!": "Schönes Wochenende!",
    "Berliner Str. 12, 50667 Köln": "Berliner Straße 12, fünf null sechs sechs sieben Köln",
    "Öffnungszeiten: Mo–Fr 9–18 Uhr, Sa 9–13 Uhr": "Öffnungszeiten: Montag bis Freitag 9 bis 18 Uhr, Samstag 9 bis 13 Uhr",
    "Abt. Einkauf, 3. Stock": "Abteilung Einkauf, dritter Stock",
    "Meine Gehaltsvorstellung liegt bei 60.000 Euro brutto im Jahr.": "Meine Gehaltsvorstellung liegt bei sechzigtausend Euro brutto im Jahr.",
    "Mit der S1 bist du in 15 Minuten am Flughafen.": "Mit der S eins bist du in 15 Minuten am Flughafen."
  };

  var LEX = [
    /* yazılı kısaltmalar */
    [/\bz\. ?B\./g, "zum Beispiel"], [/\busw\./g, "und so weiter"], [/\bbzw\./g, "beziehungsweise"], [/\bd\. ?h\./g, "das heißt"],
    [/\bu\. ?a\./g, "unter anderem"], [/\bca\./g, "circa"], [/\bevtl\./g, "eventuell"], [/\bggf\./g, "gegebenenfalls"], [/\binkl\./g, "inklusive"],
    [/\bzzgl\./g, "zuzüglich"], [/\bbzgl\./g, "bezüglich"], [/\betc\./g, "et cetera"], [/\bo\. ?Ä\./g, "oder Ähnliches"], [/\bs\. ?o\./g, "siehe oben"],
    [/\bs\. ?u\./g, "siehe unten"], [/\bvgl\./g, "vergleiche"], [/\bSt\.-Nr\./g, "Steuernummer"], [/\bSV-Nr\./g, "Sozialversicherungsnummer"], [/\bNr\./g, "Nummer"],
    [/\bTel\./g, "Telefon"], [/\bStr\./g, "Straße"], [/\bmind\./g, "mindestens"], [/\bv\. ?a\./g, "vor allem"], [/\bi\. ?d\. ?R\./g, "in der Regel"],
    [/\bz\. ?T\./g, "zum Teil"], [/\bu\. ?U\./g, "unter Umständen"], [/\bm\. ?E\./g, "meines Erachtens"], [/\bJh\./g, "Jahrhundert"],
    [/\bi\. ?A\./g, "im Auftrag"], [/\bi\. ?V\./g, "in Vertretung"], [/\bz\. ?Hd\./g, "zu Händen"], [/\bBetr\./g, "Betreff"], [/\bAnl\./g, "Anlage"],
    [/\bMwSt\.?/g, "Mehrwertsteuer"], [/\bUSt\./g, "Umsatzsteuer"], [/\bAbt\./g, "Abteilung"], [/\bn\. ?V\./g, "nach Vereinbarung"], [/\bBsp\./g, "Beispiel"],
    [/\bBj\./g, "Baujahr"], [/\bWfl\./g, "Wohnfläche"], [/\bProv\./g, "Provision"], [/\bBlk\./g, "Balkon"], [/\bStpl\./g, "Stellplatz"],
    [/\bFbh\./g, "Fußbodenheizung"], [/\bmöbl\./g, "möbliert"], [/\bsof\./g, "sofort"], [/\be\. ?V\./g, "eingetragener Verein"], [/\bMfG\b/g, "Mit freundlichen Grüßen"],
    /* sayılar, tarih, para */
    [/\b(0\d{2,4})[ \/-]?(\d{5,9})\b/g, function (m, a, b) { return digits(a) + ", " + digits(b); }],
    [/\b(110|112)\b(?!\s*(Euro|€|Gramm|Jahre|Minuten|Meter|Kilometer|Seiten|Stück))/g, function (m, n) { return digits(n); }],
    [/(\d+),(\d{2})\s*(?:Euro|€)/g, "$1 Euro $2"], [/\s*€/g, " Euro"], [/\s*%/g, " Prozent"], [/\s*m²/g, " Quadratmeter"], [/\bqm\b/g, "Quadratmeter"],
    [/\s\+\s/g, " plus "], [/(\d)\s*[–-]\s*(\d)/g, "$1 bis $2"],
    [new RegExp("([A-Za-zÄÖÜäöüß]+,?\\s+)?(\\d{1,2})\\.\\s+(?=(?:" + MONTHS + "|Stock|Obergeschoss|Jahrhundert|bis)\\b)", "g"), function (m, prev, n) {
      var p = (prev || "").trim().toLowerCase();
      var end = /^(der|die|das)$/.test(p) ? "e" : /^(am|vom|zum|im|dem|den|bis|einschließlich|ab|seit|beim|des)$/.test(p) ? "en" : "er";
      return (prev || "") + ord(+n, end) + " ";
    }],
    [/\b(1[1-9])(\d{2})\b(?!\s*(Euro|€|Gramm|Stück|Meter|Kilo|Quadratmeter|PS|Mitarbeiter|Jahre|Minuten|Seiten))/g, function (m, h, y) { return two(+h) + "hundert" + (+y ? two(+y) : ""); }],
    /* harf harf kodlama ("B-U-R-A-K"): harf adlarıyla ve aralarında durakla okunur; tireli hâli hızlı ve anlaşılmaz çıkıyor */
    [/(^|[^A-Za-zÄÖÜäöüß-])([A-ZÄÖÜ](?:-[A-ZÄÖÜ]){2,})(?![A-Za-zÄÖÜäöüß-])/g, function (m, pre, w) {
      var N = { A: "A", B: "Be", C: "Tse", D: "De", E: "E", F: "Eff", G: "Ge", H: "Ha", I: "I", J: "Jott", K: "Ka", L: "Ell", M: "Emm", N: "Enn", O: "O", P: "Pe", Q: "Ku",
        R: "Err", S: "Ess", T: "Te", U: "U", V: "Vau", W: "We", X: "Iks", Y: "Ypsilon", Z: "Zett", "Ä": "Ä", "Ö": "Ö", "Ü": "Ü" };
      return pre + w.split("-").map(function (c) { return N[c] || c; }).join(", ");
    }],
    /* harf harf ya da açılımıyla okunan kısaltmalar */
    [/\bDr\.\s/g, "Doktor "], [/\bMöbl\.\s/g, "Möbliertes "],
    [/\bICE\b/g, "I C E"], [/\bIC\b/g, "I C"], [/\bAG\b/g, "A G"], [/\bADAC\b/g, "A D A C"], [/\bARD\b/g, "A R D"], [/\bAU\b/g, "A U"], [/\bEU\b/g, "E U"],
    [/\bGEZ\b/g, "G E Z"], [/\bRE\b/g, "R E"], [/\bEC\b/g, "E C"], [/\beAT\b/g, "E A T"], [/\bAOK\b/g, "A O K"], [/\bÖPNV\b/g, "Ö P N V"],
    [/\bEG\b/g, "Erdgeschoss"], [/\bOG\b/g, "Obergeschoss"], [/\bUG\b/g, "Untergeschoss"], [/\bDG\b/g, "Dachgeschoss"],
    [/\bIT\b/g, "Ei-Ti"], [/\bPIN\b/g, "Pinn"], [/\bBIC\b/g, "Bick"], [/\bBAföG\b/g, "Bafög"], [/\bHbf\b/g, "Hauptbahnhof"], [/\bSIM\b/g, "Simm"],
    /* yabancı kökenli kelimeler */
    [/\bMeeting/g, "Mieting"], [/Homeoffice/g, "Hohm-Offis"], [/\bE-Mail/g, "I-Mail"], [/\bChefin/g, "Scheffin"], [/Friseurin/g, "Frisörin"], [/\bHey\b/g, "Hej"],
    [/\bHobbys\b/g, "Hobbies"], [/ingenieur/g, "-Inschenjör"], [/\bIngenieur/g, "Inschenjör"], [/Jobangebot/g, "Job-Angebot"], [/\bjogg/g, "dschogg"], [/\bJogg/g, "Dschogg"],
    [/Journalist/g, "Schornalist"], [/Ketchup/g, "Ketschap"], [/Laptop/g, "Läptop"], [/\bOrange/g, "Orangsche"], [/\borange/g, "orangsche"], [/Prepaid/g, "Pri-Pehd"],
    [/Serverausfall/g, "Server-Ausfall"], [/Teamfähigkeit/g, "Team-Fähigkeit"], [/garage/g, "garasche"], [/Garage/g, "Garasche"], [/Toilette/g, "Toalette"],
    [/\bsurf/g, "sörf"], [/\bSurf/g, "Sörf"], [/\b[Dd]eadline/g, "Dedlein"], [/\bchill/g, "tschill"], [/\bChill/g, "Tschill"], [/T-Shirt/g, "Ti-Schört"],
    [/Feedback/g, "Fiedbäck"], [/Smartphone/g, "Smartfohn"], [/Etage/g, "Etasche"], [/Interview/g, "Interwju"], [/\bBurger/g, "Börger"], [/Toast/g, "Tohst"],
    [/WhatsApp|Whatsapp/g, "Wotsäpp"], [/Hotline/g, "Hotlein"], [/\bTablet(s?)\b/g, "Täblet$1"], [/\bchatt/g, "tschätt"], [/\bChat/g, "Tschätt"], [/Bluse/g, "Bluhse"],
    [/Camping/g, "Kämping"], [/Budget/g, "Büdschee"], [/Aubergine/g, "Oberschiene"], [/Penicillin/g, "Penizillin"], [/Fitnessstudio/g, "Fitness-Studio"],
    [/\bMoin\b/g, "Meun"], [/Girocard/g, "Schirokard"], [/\bGiro/g, "Schiro"], [/gescannt/g, "geskännt"], [/\bscann/g, "skänn"], [/Cloud/g, "Klaud"], [/Abonnement/g, "Abonnemong"],
    [/Sneaker/g, "Snieker"], [/Steak/g, "Stehk"], [/Sandwich/g, "Sändwitsch"], [/Smoothie/g, "Smuhsie"], [/Cocktail/g, "Kocktäil"]
  ];

  window.AUDIO_SAY = SAY; window.AUDIO_LEX = LEX;
})();
