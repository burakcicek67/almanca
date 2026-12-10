DE.addPhrases({
  id: "email",
  group: "İş Hayatı",
  icon: "✉️",
  title: "E-posta ve Resmi Yazışma",
  desc: "Hitaptan kapanış selamına kadar bir Almanca e-postanın hazır kalıpları ve hangisinin hangi durumda kullanılacağı.",
  tips: [
    "Hitap–kapanış eşleşmesi: „Sehr geehrte …“ → „Mit freundlichen Grüßen“ (resmi daire, başvuru, ilk temas). „Guten Tag Herr …“ ya da „Hallo Frau …“ → „Viele Grüße“ / „Beste Grüße“ (tanıdık iş ilişkisi). „Hallo Anna“ / „Liebe Anna“ → „Viele Grüße“ / „Liebe Grüße“ (du ortamı).",
    "Hitaptan sonra virgül konur ve ilk cümle küçük harfle başlar (isimle başlamıyorsa). Kapanış selamından sonra virgül konmaz; alt satıra adın gelir.",
    "Sie, Ihnen ve Ihr hep büyük harfle yazılır. Unvan hitapta kalır: „Sehr geehrte Frau Dr. Schmidt“. Herr / Frau yalnızca soyadla kullanılır, adla değil.",
    "Karşı tarafın tonunu izle: o „Hallo Herr Kaya“ ve „Viele Grüße“ yazıyorsa sen de aynı seviyeye geçebilirsin. „MfG“, „VG“ gibi kısaltmalar iş yazışmasında özensiz durur; „LG“ yalnızca yakın meslektaş ve arkadaşlar içindir."
  ],
  items: [
    { de: "Sehr geehrte Damen und Herren,", tr: "Sayın Yetkili,", en: "Dear Sir or Madam,", n: "Kime yazdığını bilmiyorsan (daire, şirket, müşteri hizmetleri). En resmi hitap.", r: "f" },
    { de: "Sehr geehrte Frau Schmidt,", tr: "Sayın Bayan Schmidt,", en: "Dear Ms. Schmidt,", n: "Erkek için: „Sehr geehrter Herr Schmidt,“. İlk temas, başvuru ve resmi konularda.", r: "f" },
    { de: "Guten Tag Herr Weber,", tr: "İyi günler Bay Weber,", en: "Hello Mr. Weber,", n: "Resmi ama daha modern ve sıcak; günümüz iş yazışmasında çok yaygın.", r: "f" },
    { de: "Hallo Frau Becker,", tr: "Merhaba Bayan Becker,", en: "Hi Ms. Becker,", n: "Sie korunur ama ton rahattır; birkaç yazışmadan sonra normaldir.", r: "" },
    { de: "Hallo zusammen,", tr: "Herkese merhaba,", en: "Hello everyone,", n: "Birden çok kişiye ya da ekibe yazarken. Daha resmi: „Guten Tag zusammen,“.", r: "i" },
    { de: "Liebe Anna,", tr: "Sevgili Anna,", en: "Dear Anna,", n: "Erkek için „Lieber Thomas,“. Du dediğin meslektaşlara; gruba: „Liebe Kolleginnen und Kollegen,“.", r: "i" },
    { de: "vielen Dank für Ihre E-Mail.", tr: "E-postanız için çok teşekkürler.", en: "Thank you very much for your email.", n: "En yaygın giriş cümlesi. Hitaptaki virgülden sonra geldiği için küçük harfle başlar.", r: "f" },
    { de: "vielen Dank für die schnelle Rückmeldung.", tr: "Hızlı dönüşünüz için çok teşekkürler.", en: "Thank you very much for the quick reply.", n: "Rückmeldung = geri dönüş, yanıt. Hem du hem Sie ile kullanılır.", r: "" },
    { de: "ich schreibe Ihnen, weil ich eine Frage zu meiner Rechnung habe.", tr: "Faturamla ilgili bir sorum olduğu için size yazıyorum.", en: "I am writing to you because I have a question about my bill.", n: "Kalıp: „ich schreibe Ihnen, weil …“ ya da „ich habe eine Frage zu …“.", r: "f" },
    { de: "wie telefonisch besprochen sende ich Ihnen die Unterlagen.", tr: "Telefonda konuştuğumuz gibi belgeleri gönderiyorum.", en: "As discussed on the phone, I am sending you the documents.", n: "Önceki konuşmaya bağlamak için. Benzer: „wie vereinbart“ = kararlaştırdığımız gibi.", r: "f" },
    { de: "ich beziehe mich auf Ihr Schreiben vom 12. Mai.", tr: "12 Mayıs tarihli yazınıza istinaden yazıyorum.", en: "I am writing in reference to your letter of May 12.", n: "Resmi dairelere cevapta; dosya numarasını (Aktenzeichen) konu satırına yaz.", r: "f" },
    { de: "im Anhang finden Sie die gewünschten Unterlagen.", tr: "İstediğiniz belgeleri ekte bulabilirsiniz.", en: "Please find the requested documents attached.", n: "Anhang = ek. Du ile: „im Anhang findest du …“", r: "f" },
    { de: "anbei sende ich Ihnen meinen Lebenslauf.", tr: "Ekte özgeçmişimi gönderiyorum.", en: "Please find my résumé (CV) attached.", n: "anbei = ekte, ilişikte. Başvuru e-postalarının standart cümlesi.", r: "f" },
    { de: "Könnten Sie mir bitte mitteilen, wann der Termin stattfindet?", tr: "Randevunun ne zaman olduğunu bana bildirir misiniz?", en: "Could you please let me know when the appointment will take place?", n: "Kibar soru kalıbı: „Könnten Sie mir bitte mitteilen, ob / wann / wie …“", r: "f" },
    { de: "Ich wäre Ihnen dankbar, wenn Sie mir die Unterlagen bis Freitag zusenden könnten.", tr: "Belgeleri cumaya kadar gönderebilirseniz çok memnun olurum.", en: "I would be grateful if you could send me the documents by Friday.", n: "Tarihli rica için en kibar kalıp.", r: "f" },
    { de: "Könnten Sie mir das bitte kurz bestätigen?", tr: "Bunu bana kısaca teyit eder misiniz?", en: "Could you please quickly confirm that for me?", n: "Randevu, tarih ya da anlaşmayı yazılı teyit ettirmek için.", r: "f" },
    { de: "Leider muss ich unseren Termin am Montag absagen.", tr: "Maalesef pazartesi günkü randevumuzu iptal etmem gerekiyor.", en: "Unfortunately, I have to cancel our appointment on Monday.", n: "absagen = iptal etmek, verschieben = ertelemek: „Könnten wir den Termin verschieben?“", r: "f" },
    { de: "Entschuldigen Sie bitte die späte Antwort.", tr: "Geç cevap verdiğim için kusura bakmayın.", en: "Please excuse the late reply.", n: "Du ile: „Entschuldige die späte Antwort.“ ya da „Sorry für die späte Antwort.“", r: "f" },
    { de: "Ich wollte kurz nachfragen, ob Sie meine E-Mail erhalten haben.", tr: "E-postamın elinize ulaşıp ulaşmadığını sormak istemiştim.", en: "I just wanted to check whether you received my email.", n: "Nazik hatırlatma kalıbı; birkaç gün cevap gelmeyince yazılır.", r: "f" },
    { de: "Ich habe Frau Krause in CC gesetzt.", tr: "Bayan Krause'yi bilgiye (CC) ekledim.", en: "I've CC'd Ms. Krause.", n: "„in CC setzen“ ya da „in Kopie nehmen“. Yalnızca bilgi için: „zur Info“.", r: "" },
    { de: "Für Rückfragen stehe ich Ihnen gern zur Verfügung.", tr: "Sorularınız olursa memnuniyetle yardımcı olurum.", en: "Please don't hesitate to contact me if you have any questions.", n: "Resmi e-postanın klasik son cümlesi. Rückfrage = ek soru.", r: "f" },
    { de: "Ich freue mich auf Ihre Rückmeldung.", tr: "Dönüşünüzü bekliyorum.", en: "I look forward to your reply.", n: "Cevap beklediğin her resmi e-postada. Du ile: „Ich freue mich auf deine Rückmeldung.“", r: "f" },
    { de: "Vielen Dank im Voraus.", tr: "Şimdiden çok teşekkürler.", en: "Thank you in advance.", n: "Bir ricadan sonra, kapanış selamından hemen önce yazılır.", r: "" },
    { de: "Mit freundlichen Grüßen", tr: "Saygılarımla", en: "Sincerely", n: "„Sehr geehrte …“ ile birlikte kullanılır. Resmi daire, başvuru ve ilk temas için standart.", r: "f" },
    { de: "Viele Grüße", tr: "Selamlar", en: "Kind regards", n: "En çok yönlü kapanış: „Guten Tag“ ve „Hallo“ hitaplarıyla, Sie ya da du fark etmez.", r: "" },
    { de: "Beste Grüße", tr: "En iyi dileklerimle", en: "Best regards", n: "„Viele Grüße“ ile aynı seviyede; iş yazışmasında modern ve yaygın.", r: "" },
    { de: "Liebe Grüße", tr: "Sevgiler", en: "Warm wishes (informal, friendly)", n: "Yalnızca du dediğin, iyi tanıdığın kişilere. Resmi dairelere ve ilk temasta asla.", r: "i" },
    { de: "Ich bin bis einschließlich 15. August nicht im Büro. In dringenden Fällen wenden Sie sich bitte an Frau Krause.", tr: "15 Ağustos dahil ofiste değilim. Acil durumlarda lütfen Bayan Krause'ye başvurun.", en: "I will be out of the office up to and including August 15. For urgent matters, please contact Ms. Krause.", n: "Abwesenheitsnotiz (otomatik yanıt) şablonu; izne çıkmadan önce ayarlanır.", r: "f" }
  ],
  dialogs: [
    { title: "Resmi e-posta ve cevabı (A: sen, B: şirket)", lines: [
      ["A", "Sehr geehrte Damen und Herren,", "Sayın Yetkili,"],
      ["A", "ich schreibe Ihnen, weil ich eine Frage zu meiner Rechnung vom 3. Mai habe. Könnten Sie mir bitte mitteilen, wofür die zusätzlichen 15 Euro berechnet wurden?", "3 Mayıs tarihli faturamla ilgili bir sorum olduğu için yazıyorum. Ek 15 euronun ne için alındığını bildirir misiniz?"],
      ["A", "Vielen Dank im Voraus. Mit freundlichen Grüßen – Deniz Kaya", "Şimdiden çok teşekkürler. Saygılarımla – Deniz Kaya"],
      ["B", "Guten Tag Herr Kaya,", "İyi günler Bay Kaya,"],
      ["B", "vielen Dank für Ihre E-Mail. Die 15 Euro sind die einmalige Anschlussgebühr. Im Anhang finden Sie eine genaue Übersicht.", "E-postanız için teşekkürler. 15 euro, tek seferlik bağlantı ücretidir. Ayrıntılı dökümü ekte bulabilirsiniz."],
      ["B", "Für Rückfragen stehe ich Ihnen gern zur Verfügung. Viele Grüße – Lena Hoffmann", "Sorularınız olursa memnuniyetle yardımcı olurum. Selamlar – Lena Hoffmann"]
    ] },
    { title: "Meslektaşla kısa yazışma, du ile (A: sen, B: meslektaş)", lines: [
      ["A", "Hallo Anna,", "Merhaba Anna,"],
      ["A", "kannst du mir bitte die Präsentation von gestern schicken? Ich brauche sie bis morgen Mittag.", "dünkü sunumu bana gönderebilir misin? Yarın öğlene kadar lazım."],
      ["A", "Danke dir und viele Grüße – Deniz", "Teşekkürler ve selamlar – Deniz"],
      ["B", "Hi Deniz,", "Selam Deniz,"],
      ["B", "klar, findest du im Anhang. Sag Bescheid, wenn noch etwas fehlt.", "tabii, ekte bulabilirsin. Eksik bir şey olursa haber ver."],
      ["B", "Liebe Grüße – Anna", "Sevgiler – Anna"]
    ] }
  ]
});
