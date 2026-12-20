(() => {
  const nav = document.querySelector(".tab-wrap");
  const menu = document.querySelector(".mobile-nav-toggle");
  const languageButton = document.getElementById("language-toggle");
  const dialog = document.getElementById("image-dialog");
  const dialogImage = document.getElementById("image-dialog-image");
  const caption = document.getElementById("image-dialog-caption");

  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("menu-open");
    menu.setAttribute("aria-expanded", String(open));
  });
  const updateScrolledNav = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", updateScrolledNav, { passive: true });
  updateScrolledNav();

  document.querySelectorAll(".gallery-item").forEach(button => {
    button.addEventListener("click", () => {
      dialogImage.src = button.dataset.galleryImage;
      dialogImage.alt = button.dataset.galleryCaption;
      caption.textContent = button.dataset.galleryCaption;
      dialog.showModal();
    });
  });
  document.getElementById("image-dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    dialogImage.removeAttribute("src");
    dialogImage.alt = "";
  });

  const contactView = document.getElementById("view-kontakt");
  const contact = document.createElement("section");
  contact.className = "contact-form-section";
  contact.innerHTML = `
    <h2>Skriv ett meddelande</h2>
    <p>Formuläret öppnar ditt e-postprogram med meddelandet ifyllt. Lägg till kyrkans e-postadress som mottagare innan du skickar.</p>
    <form class="portal-form">
      <label>Namn <input name="name" autocomplete="name" maxlength="100" required></label>
      <label>Din e-postadress <input name="email" type="email" autocomplete="email" maxlength="254" required></label>
      <label>Meddelande <textarea name="message" maxlength="5000" required></textarea></label>
      <button class="button-primary" type="submit">Öppna e-postprogram</button>
      <p class="portal-message" role="status"></p>
    </form>`;
  contactView.querySelector(".section-page").append(contact);
  contact.querySelector("form").addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const fields = new FormData(form);
    const name = fields.get("name").trim();
    const email = fields.get("email").trim();
    const message = fields.get("message").trim();
    if (!name || !message) {
      form.querySelector(".portal-message").textContent = "Fyll i namn och meddelande.";
      return;
    }
    const subject = encodeURIComponent("Meddelande till församlingen");
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
    form.querySelector(".portal-message").textContent = "Ditt e-postprogram öppnas. Lägg till mottagare och skicka därifrån.";
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  });

  const translations = new Map([
    ["Meny", "القائمة"], ["Hem", "الرئيسية"], ["Startsida", "الرئيسية"],
    ["Verksamhet", "الأنشطة"], ["Sång & musik", "الترانيم والموسيقى"],
    ["Bibelstudier", "دراسة الكتاب المقدس"], ["Spel", "الألعاب"], ["Kontakt", "اتصل بنا"],
    ["Medlem & ledare", "الأعضاء والخدام"], ["Söndagsskola", "مدارس الأحد"],
    ["Ungdom", "الشباب"], ["Barn", "الأطفال"], ["Utflykter", "الرحلات"],
    ["Lovsång", "التسبحة"], ["Taraneem", "الترانيم"], ["Kyrkokör", "كورال الكنيسة"],
    ["Arabiska → Franko", "العربية ← فرانكو"], ["Sociala medier", "وسائل التواصل"],
    ["Biktider", "مواعيد الاعتراف"], ["Närvaro", "الحضور"],
    ["Välkommen", "أهلاً بكم"], ["En plats att höra hemma.", "مكان تجد فيه بيتك."],
    ["Vi är en koptisk-ortodox gemenskap i Norrköping. Kom som du är och fira gudstjänst med oss.", "نحن جماعة قبطية أرثوذكسية في نورشوبينغ. أهلاً بك لتصلي معنا."],
    ["Planera ditt besök", "خطط لزيارتك"], ["Se kalendern", "عرض التقويم"],
    ["Nästa samling", "اللقاء القادم"], ["dagar", "أيام"], ["timmar", "ساعات"],
    ["minuter", "دقائق"], ["sekunder", "ثوانٍ"], ["Idag i kyrkan", "اليوم في الكنيسة"],
    ["Koptiskt datum", "التاريخ القبطي"], ["Fasta", "الصوم"], ["Synaxariet", "السنكسار"],
    ["Tryck för att läsa alla dagens helgon", "اضغط لقراءة سير قديسي اليوم"],
    ["Kalender", "التقويم"], ["Du är varmt välkommen", "نرحب بك"],
    ["Besök vår kyrka", "زر كنيستنا"],
    ["Vare sig det är ditt första besök eller om du har varit med länge, finns det en plats för dig hos oss.", "سواء كانت زيارتك الأولى أو كنت معنا منذ زمن، فلك مكان بيننا."],
    ["Veckans samlingar", "لقاءات الأسبوع"], ["Välj en aktivitet för mer information", "اختر نشاطاً للمزيد من المعلومات"],
    ["Gudomlig liturgi", "القداس الإلهي"], ["Midnattslovsång", "تسبحة نصف الليل"],
    ["Ungdomskväll", "اجتماع الشباب"], ["Hitta det du söker", "اعثر على ما تبحث عنه"],
    ["Utforska vår gemenskap", "اكتشف حياة كنيستنا"], ["Från vår gemenskap", "من حياة كنيستنا"],
    ["Bildgalleri", "معرض الصور"], ["Bildvärld och inspiration", "صور وتأملات"],
    ["Lyssna · lär dig · spela", "استمع · تعلم · العب"]
  ]);
  const scopes = [
    document.querySelector(".mobile-nav-toggle"), document.getElementById("primary-navigation"),
    document.querySelector(".hero-copy"), document.querySelector(".countdown-label"),
    document.querySelector(".countdown"), document.getElementById("view-hem"),
    document.getElementById("view-spel")
  ];
  const translatedNodes = new Map();
  const translatedParents = new Map();
  function setArabic(enabled) {
    if (enabled) {
      scopes.forEach(scope => {
        const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
          const node = walker.currentNode;
          const parent = node.parentElement;
          if (!parent || parent.id === "welcome-name" || parent.closest("#community-posts, #community-discussion-hem, #calendar-events, #quiz-game, #hymn-game")) continue;
          const arabic = translations.get(node.nodeValue.trim());
          if (!arabic || translatedNodes.has(node)) continue;
          translatedNodes.set(node, node.nodeValue);
          if (!translatedParents.has(parent)) translatedParents.set(parent, [parent.getAttribute("lang"), parent.getAttribute("dir")]);
          node.nodeValue = arabic;
          parent.setAttribute("lang", "ar");
          parent.setAttribute("dir", "rtl");
        }
      });
    } else {
      translatedNodes.forEach((value, node) => { node.nodeValue = value; });
      translatedParents.forEach(([lang, dir], parent) => {
        if (lang === null) parent.removeAttribute("lang"); else parent.setAttribute("lang", lang);
        if (dir === null) parent.removeAttribute("dir"); else parent.setAttribute("dir", dir);
      });
      translatedNodes.clear();
      translatedParents.clear();
    }
    languageButton.textContent = enabled ? "Svenska" : "العربية";
    languageButton.lang = enabled ? "sv" : "ar";
    languageButton.setAttribute("aria-pressed", String(enabled));
    languageButton.setAttribute("aria-label", enabled ? "Visa sidan på svenska" : "Visa delar av sidan på arabiska");
    languageNotice.hidden = !enabled;
  }
  const languageNotice = document.createElement("p");
  languageNotice.className = "language-notice";
  languageNotice.lang = "ar";
  languageNotice.dir = "rtl";
  languageNotice.hidden = true;
  languageNotice.textContent = "القائمة وبعض العناوين متاحة بالعربية. بقية المحتوى والخدمات متاحة بالسويدية.";
  nav.append(languageNotice);
  languageButton.setAttribute("aria-pressed", "false");
  languageButton.addEventListener("click", () => setArabic(languageButton.getAttribute("aria-pressed") !== "true"));

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06 });
    document.querySelectorAll("#view-hem .section-heading, #view-hem .today-grid, #view-hem .home-lower, #view-hem .quick-links, #view-hem .schedule-strip, #view-hem .gallery-grid").forEach(element => {
      element.dataset.editorialReveal = "";
      observer.observe(element);
    });
  }
})();
