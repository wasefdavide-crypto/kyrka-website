(() => {
  const search = document.getElementById("taraneem-search");
  const list = document.getElementById("taraneem-list");
  const count = document.getElementById("taraneem-count");
  const firstLine = text => (text.split("\n").find(line => line.trim()) || "").replace(/^\(/, "").trim();
  const normalize = text => (text || "").normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("sv").trim();
  const songs = [...window.TARANEEM].sort((a, b) =>
    firstLine(a.latin).localeCompare(firstLine(b.latin), "sv", { sensitivity: "base" })
  );

  function version(label, text, lang, direction) {
    const section = document.createElement("section");
    section.className = `taraneem-version${lang === "ar" ? " taraneem-arabic" : ""}`;
    const heading = document.createElement("h3");
    heading.lang = lang;
    if (direction) heading.dir = direction;
    heading.textContent = label;
    const lyrics = document.createElement("p");
    lyrics.className = "taraneem-lyrics";
    lyrics.lang = lang;
    if (direction) lyrics.dir = direction;
    lyrics.textContent = lang === "ar" ? text.replace(/\n[ \t]*\n+/g, "\n") : text;
    section.append(heading, lyrics);
    return section;
  }

  function render() {
    const query = normalize(search.value);
    const matches = songs.filter(song =>
      [song.arabic, song.arabicRefrain, song.latin, song.swedish, song.refrain, song.swedishRefrain].some(text => normalize(text).includes(query))
    );
    list.replaceChildren();
    count.textContent = matches.length === 1 ? "1 sång" : `${matches.length} sånger`;
    if (!matches.length) {
      const empty = document.createElement("p");
      empty.textContent = "Inga sånger hittades. Prova en annan sökning.";
      list.append(empty);
      return;
    }

    matches.forEach(song => {
      const card = document.createElement("details");
      card.className = "card taraneem-song";
      const summary = document.createElement("summary");
      const titles = document.createElement("span");
      titles.className = "taraneem-titles";
      [
        [firstLine(song.latin), "taraneem-title", "", ""],
        [firstLine(song.arabic), "taraneem-alias", "ar", "rtl"],
        [firstLine(song.swedish), "taraneem-alias", "sv", ""]
      ].forEach(([text, className, lang, direction]) => {
        const title = document.createElement("span");
        title.className = className;
        if (lang) title.lang = lang;
        if (direction) title.dir = direction;
        title.textContent = text;
        titles.append(title);
      });
      summary.append(titles);
      const versions = document.createElement("div");
      versions.className = "taraneem-versions";
      const swedish = version("Svensk översättning", song.swedish, "sv");
      versions.append(
        version("عربي", song.arabic, "ar", "rtl"),
        version("Latinsk translitterering", song.latin, "ar-Latn"),
        swedish
      );
      if (song.refrain && !song.refrain.includes("ingen separat")) {
        const refrain = document.createElement("section");
        refrain.className = "taraneem-refrain";
        const heading = document.createElement("h3");
        heading.textContent = "Refräng";
        const grid = document.createElement("div");
        grid.className = "taraneem-refrain-grid";
        grid.append(
          version("عربي", song.arabicRefrain, "ar", "rtl"),
          version("Latinsk translitterering", song.refrain.replace(/^\(/, ""), "ar-Latn"),
          version("Svenska", song.swedishRefrain, "sv")
        );
        refrain.append(heading, grid);
        versions.append(refrain);
      }
      card.append(summary, versions);
      list.append(card);
    });
  }

  search.addEventListener("input", render);
  render();
})();
