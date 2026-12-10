DE.addPhrases({
  id: "arzt",
  group: "Yerleşme ve Resmi İşler",
  icon: "🩺",
  title: "Doktor, Eczane ve Acil",
  desc: "Randevu almaktan şikâyetini anlatmaya, rapor ve reçeteden acil duruma kadar sağlıkla ilgili kalıplar.",
  tips: [
    "Önce Hausarzt'a (aile hekimi) gidilir; uzman hekim (Facharzt) için çoğu zaman ondan Überweisung alırsın. Uzman randevusu haftalar sürebilir; 116 117'nin randevu servisi yardımcı olur.",
    "Hayati tehlikede 112'yi ara (ambulans ve itfaiye). Gece ve hafta sonu, acil olmayan hastalıklar için 116 117 (nöbetçi hekim hattı). Notaufnahme gerçek aciller içindir; hafif durumlarda saatlerce beklersin.",
    "Hasta olunca işe başlama saatinden önce işverene haber ver. Rapor (Krankschreibung, kısaca AU) yasal olarak en geç 4. gün gerekir, ama birçok işveren ilk günden ister. Doktor raporu Krankenkasse'ye elektronik yollar.",
    "İlaç yalnızca Apotheke'de satılır; dm ve Rossmann gibi drogerie'lerde gerçek ilaç bulunmaz. Reçeteli ilaçta 5–10 € katkı payı ödersin. Gece ve pazar günü nöbetçi eczane: Notdienst-Apotheke."
  ],
  items: [
    { de: "Ich hätte gern einen Termin, möglichst diese Woche.", tr: "Mümkünse bu hafta için randevu almak istiyorum.", en: "I'd like to make an appointment, this week if possible.", n: "Telefonda ya da randevu uygulamalarından. Acilse ekle: „Es ist dringend.“", r: "" },
    { de: "Kann ich heute noch vorbeikommen? Es ist dringend.", tr: "Bugün gelebilir miyim? Acil.", en: "Can I come in today? It's urgent.", n: "Çoğu Hausarzt'ta sabahları randevusuz „Akutsprechstunde“ olur; beklemeyi göze al.", r: "" },
    { de: "Nehmen Sie neue Patienten auf?", tr: "Yeni hasta kabul ediyor musunuz?", en: "Are you accepting new patients?", n: "Yeni gelenler için kritik soru: birçok muayenehane „Aufnahmestopp“ uygular.", r: "f" },
    { de: "Waren Sie schon mal bei uns?", tr: "Daha önce bize geldiniz mi?", en: "Have you been to our practice before?", n: "Duyacağın: İlk kez gidiyorsan: „Nein, ich bin zum ersten Mal hier.“", r: "f" },
    { de: "Wie sind Sie versichert?", tr: "Sigortanız nedir?", en: "What kind of health insurance do you have? (public or private)", n: "Duyacağın: Cevap: „Gesetzlich, bei der AOK.“ ya da „Privat.“", r: "f" },
    { de: "Ihre Versichertenkarte, bitte.", tr: "Sigorta kartınız lütfen.", en: "Your insurance card, please.", n: "Duyacağın: Krankenkasse'nin çipli kartı (Gesundheitskarte); her üç aylık dönemde ilk gidişte okutulur.", r: "f" },
    { de: "Nehmen Sie bitte noch kurz im Wartezimmer Platz.", tr: "Lütfen bekleme odasında biraz oturun.", en: "Please take a seat in the waiting room for a moment.", n: "Duyacağın: Wartezimmer'e girerken herkese „Guten Tag“ demek âdettir.", r: "f" },
    { de: "Was fehlt Ihnen?", tr: "Şikâyetiniz nedir?", en: "What seems to be the problem? (lit. What are you missing?)", n: "Duyacağın: Kelimesi kelimesine „Neyiniz eksik?“. Aynı anlamda: „Was kann ich für Sie tun?“", r: "f" },
    { de: "Ich habe Schmerzen im Rücken.", tr: "Sırtım ağrıyor.", en: "I have pain in my back.", n: "Yer değiştir: im Bauch (karın), im Hals (boğaz), in der Brust (göğüs), im Knie (diz).", r: "" },
    { de: "Ich habe seit drei Tagen Fieber und Husten.", tr: "Üç gündür ateşim ve öksürüğüm var.", en: "I've had a fever and a cough for three days.", n: "Schnupfen = nezle, Durchfall = ishal. „Ich bin erkältet“ = üşüttüm.", r: "" },
    { de: "Mir ist schwindelig und übel.", tr: "Başım dönüyor ve midem bulanıyor.", en: "I feel dizzy and nauseous.", n: "„Mir ist …“ kalıbı: Mir ist schlecht (midem bulanıyor), Mir ist kalt (üşüyorum).", r: "" },
    { de: "Hier tut es weh.", tr: "Şuram ağrıyor.", en: "It hurts here.", n: "Göstererek söyle. Doktor sorar: „Wo tut es weh?“", r: "" },
    { de: "Seit wann haben Sie die Beschwerden?", tr: "Şikâyetleriniz ne zamandan beri var?", en: "How long have you had these symptoms?", n: "Duyacağın: Beschwerden = şikâyetler. Cevap: „Seit gestern.“ / „Seit einer Woche.“", r: "f" },
    { de: "Machen Sie bitte den Oberkörper frei.", tr: "Lütfen belden yukarınızı açın.", en: "Please undress from the waist up.", n: "Duyacağın: Muayeneden önce. Sonrasında: „Sie können sich wieder anziehen.“", r: "f" },
    { de: "Atmen Sie bitte tief ein und aus.", tr: "Lütfen derin nefes alıp verin.", en: "Please breathe in and out deeply.", n: "Duyacağın: Ciğerleri dinlerken. „Luft anhalten“ = nefesinizi tutun.", r: "f" },
    { de: "Nehmen Sie Medikamente?", tr: "İlaç kullanıyor musunuz?", en: "Are you taking any medication?", n: "Duyacağın: Sürekli kullandığın ilaçlar sorulur. „Ja, ich nehme …“ / „Nein, keine.“", r: "f" },
    { de: "Ich bin allergisch gegen Penicillin.", tr: "Penisiline alerjim var.", en: "I'm allergic to penicillin.", n: "Doktorun sorusu: „Haben Sie Allergien?“ Yoksa: „Nein, keine bekannt.“", r: "" },
    { de: "Ich brauche eine Krankschreibung für meinen Arbeitgeber.", tr: "İşverenim için rapora ihtiyacım var.", en: "I need a sick note (Krankschreibung) for my employer.", n: "Resmi adı Arbeitsunfähigkeitsbescheinigung, kısaca AU. Günlük dilde „gelber Schein“ de denir.", r: "" },
    { de: "Ich schreibe Sie bis Freitag krank.", tr: "Size cumaya kadar rapor yazıyorum.", en: "I'll write you a sick note through Friday.", n: "Duyacağın: krankschreiben = rapor vermek. Hâlâ hastaysan uzatma: Folgebescheinigung.", r: "f" },
    { de: "Ich brauche eine Überweisung zum Orthopäden.", tr: "Ortopedi uzmanına sevk istiyorum.", en: "I need a referral to an orthopedist.", n: "Überweisung = sevk. Hautarzt (cildiye), HNO-Arzt (KBB), Augenarzt (göz).", r: "" },
    { de: "Können Sie mir etwas dagegen verschreiben?", tr: "Bunun için bir şey yazabilir misiniz?", en: "Can you prescribe me something for it?", n: "verschreiben = reçete yazmak. Rezept = reçete.", r: "f" },
    { de: "Ich möchte dieses Rezept einlösen.", tr: "Bu reçetedeki ilacı almak istiyorum.", en: "I'd like to get this prescription filled.", n: "einlösen = reçeteyi eczaneye verip ilacı almak. Artık çoğu reçete E-Rezept: eczanede Versichertenkarte'ni okutman yeter.", r: "" },
    { de: "Ich brauche etwas gegen Halsschmerzen.", tr: "Boğaz ağrısı için bir şey istiyorum.", en: "I need something for a sore throat.", n: "Eczane kalıbı „etwas gegen …“: Kopfschmerzen, Husten, Durchfall, Heuschnupfen (saman nezlesi).", r: "" },
    { de: "Brauche ich dafür ein Rezept?", tr: "Bunun için reçete gerekli mi?", en: "Do I need a prescription for that?", n: "rezeptfrei = reçetesiz, rezeptpflichtig = reçeteli (örneğin antibiyotik).", r: "" },
    { de: "Wie oft soll ich das einnehmen?", tr: "Bunu ne sıklıkta almalıyım?", en: "How often should I take this?", n: "Tipik cevap: „Dreimal täglich nach dem Essen.“ (Günde üç kez, yemekten sonra.)", r: "" },
    { de: "Ich brauche einen Krankenwagen!", tr: "Ambulansa ihtiyacım var!", en: "I need an ambulance!", n: "112'yi ara: neredesin, ne oldu, kaç kişi. Görevli bitirmeden kapatma.", r: "" },
    { de: "Wo ist die Notaufnahme?", tr: "Acil servis nerede?", en: "Where is the emergency room?", n: "Hastanenin acil girişi. Tabelalarda „Notaufnahme“ ya da „Zentrale Notaufnahme“ yazar.", r: "" },
    { de: "Gute Besserung!", tr: "Geçmiş olsun!", en: "Get well soon!", n: "Hasta olan herkese söylenir; doktor ve eczacı da böyle uğurlar. Cevap: „Danke!“", r: "" }
  ],
  dialogs: [
    { title: "Muayenehaneyi arama (A: sen, B: sekreter)", lines: [
      ["A", "Guten Morgen. Ich habe starke Halsschmerzen und Fieber. Kann ich heute noch vorbeikommen?", "Günaydın. Boğazım çok ağrıyor ve ateşim var. Bugün gelebilir miyim?"],
      ["B", "Waren Sie schon mal bei uns?", "Daha önce bize geldiniz mi?"],
      ["A", "Nein, ich bin neu hier.", "Hayır, buraya yeni geldim."],
      ["B", "Wie sind Sie versichert?", "Sigortanız nedir?"],
      ["A", "Gesetzlich, bei der Techniker.", "Yasal sigorta, Techniker'de."],
      ["B", "Gut, kommen Sie um elf und bringen Sie Ihre Versichertenkarte mit. Sie müssen aber mit Wartezeit rechnen.", "Tamam, on birde gelin ve sigorta kartınızı getirin. Ama beklemeniz gerekebilir."],
      ["A", "Kein Problem. Vielen Dank, bis gleich!", "Sorun değil. Çok teşekkürler, birazdan görüşürüz!"]
    ] },
    { title: "Doktorun odasında (A: doktor, B: sen)", lines: [
      ["A", "Guten Tag, Herr Kaya. Was fehlt Ihnen?", "İyi günler Bay Kaya. Şikâyetiniz nedir?"],
      ["B", "Ich habe seit drei Tagen Husten und Fieber, und mir tut alles weh.", "Üç gündür öksürüğüm ve ateşim var, her yerim ağrıyor."],
      ["A", "Machen Sie bitte den Oberkörper frei, ich höre Sie mal ab.", "Lütfen belden yukarınızı açın, bir dinleyeyim."],
      ["B", "Ist es etwas Schlimmes?", "Ciddi bir şey mi?"],
      ["A", "Nein, ein grippaler Infekt. Ich schreibe Sie bis Freitag krank und verschreibe Ihnen etwas gegen den Husten.", "Hayır, soğuk algınlığı. Cumaya kadar rapor yazıyorum, öksürük için de bir ilaç veriyorum."],
      ["B", "Danke. Wie oft soll ich das einnehmen?", "Teşekkürler. Onu ne sıklıkta almalıyım?"],
      ["A", "Dreimal täglich nach dem Essen. Gute Besserung!", "Günde üç kez, yemekten sonra. Geçmiş olsun!"]
    ] }
  ]
});
