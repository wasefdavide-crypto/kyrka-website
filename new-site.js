(() => {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  function setTheme(nextTheme) {
    document.body.classList.toggle("dark", nextTheme === "dark");
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("church-theme", nextTheme);
  }

  const savedTheme = localStorage.getItem("church-theme");
  setTheme(savedTheme === "dark" ? "dark" : "light");
  $("#themeButton")?.addEventListener("click", () => {
    setTheme(document.body.classList.contains("dark") ? "light" : "dark");
  });
  $("#mobileTheme")?.addEventListener("click", () => {
    setTheme(document.body.classList.contains("dark") ? "light" : "dark");
  });

  $$(".hymnify-tabs [data-hymn-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      $$(".hymnify-tabs [data-hymn-tab]").forEach((item) => item.classList.toggle("active", item === button));
      $$(".hymnify-lyrics").forEach((panel) => panel.classList.toggle("active", panel.dataset.hymnPanel === button.dataset.hymnTab));
    });
  });

  const hymns = [
    {
      title: "Marad engil eid el-qiyama",
      coptic: ["Ⲙⲁⲣⲁⲛ ϧⲉⲛ ⲡⲉⲓⲉϩⲟⲟⲩ · ϧⲉⲛ ⲡⲥⲁϩⲛⲓ ⲛ̇ϫⲉ ⲡⲭⲣⲓⲥⲧⲟⲥ", "ⲁⲗⲗⲏⲗⲟⲩⲓⲁ · ⲁⲗⲗⲏⲗⲟⲩⲓⲁ · ⲁⲗⲗⲏⲗⲟⲩⲓⲁ"],
      latin: ["Marad engil eid el-qiyama · Pi Christos aftah el kabar", "Ta 3amma khtak · alla fi amr el mawt"],
      swedish: ["Kom, låt oss fira uppståndelsens dag.", "Kristus har brutit dödens makt och vunnit seger."],
      arabic: ["مرحبا في عيد القيامة المبارك", "المسيح قام من الأموات وداس الموت بالموت"]
    },
    {
      title: "Shaylak fee alby",
      coptic: ["Ϣⲁⲓⲗⲁⲕ ϧⲉⲛ ⲡⲁϩⲏⲧ", "ⲫⲁϯ ⲛⲁϩⲣⲓ ⲛⲓ ⲁⲗⲗⲏⲗⲟⲩⲓⲁ"],
      latin: ["Shaylak fee alby ya a7la ab", "Shayef makany fee 3enek ya Rab"],
      swedish: ["Jag bär Dig i mitt hjärta, min bästa Fader.", "Du ser min plats i Dina ögon, o Herre."],
      arabic: ["شايلك في قلبي يا أحلى أب", "شايف مكاني في عينك يا رب"]
    }
  ];

  const hymnTitles = $("#hymnifyTitles");
  if (hymnTitles) {
    hymns.forEach((hymn, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = index === 0 ? "active" : "";
      button.innerHTML = `<span>${String(index + 1).padStart(2, "0")}</span><strong>${hymn.title}</strong>`;
      button.addEventListener("click", () => {
        $$("#hymnifyTitles button").forEach((item) => item.classList.toggle("active", item === button));
        $("#hymnifyTitle").textContent = hymn.title;
        ["coptic", "latin", "swedish", "arabic"].forEach((language) => {
          const panel = $(`[data-hymn-panel="${language}"]`);
          if (panel) panel.innerHTML = hymn[language].map((line) => `<p>${line}</p>`).join("");
        });
        $("#hymnifyCount").textContent = `${index + 1} / ${hymns.length}`;
      });
      hymnTitles.append(button);
    });
  }

  function firstLine(text) {
    return String(text || "").split("\n").find((line) => line.trim())?.replace(/^\(/, "").trim() || "";
  }

  function normalize(text) {
    return String(text || "").normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("sv");
  }

  const taraneem = window.TARANEEM || [];
  const taraneemSearch = $("#taraneemSearch");
  const taraneemList = $("#taraneemList");
  function renderTaraneem() {
    if (!taraneemList) return;
    const query = normalize(taraneemSearch?.value);
    const matches = taraneem.filter((song) =>
      [song.arabic, song.latin, song.swedish].some((text) => normalize(text).includes(query))
    );
    $("#taraneemCount").textContent = `${matches.length} sång${matches.length === 1 ? "" : "er"}`;
    taraneemList.replaceChildren();
    matches.forEach((song) => {
      const card = document.createElement("details");
      card.className = "taraneem-card";
      card.innerHTML = `
        <summary>
          <span class="taraneem-franco">${firstLine(song.latin)}</span>
          <span class="taraneem-swedish">${firstLine(song.swedish)}</span>
          <span class="taraneem-arabic" lang="ar" dir="rtl">${firstLine(song.arabic)}</span>
        </summary>
        <div class="taraneem-versions">
          <section><h3>Arabiska</h3><p lang="ar" dir="rtl">${String(song.arabic || "").replaceAll("<", "&lt;").replace(/\n/g, "<br>")}</p></section>
          <section><h3>Franco</h3><p lang="cop-Latn">${String(song.latin || "").replaceAll("<", "&lt;").replace(/\n/g, "<br>")}</p></section>
          <section><h3>Svenska</h3><p>${String(song.swedish || "").replaceAll("<", "&lt;").replace(/\n/g, "<br>")}</p></section>
        </div>`;
      card.addEventListener("toggle", () => {
        if (card.open) {
          $$("#taraneemList details").forEach((other) => {
            if (other !== card) other.open = false;
          });
        }
      });
      taraneemList.append(card);
    });
  }
  taraneemSearch?.addEventListener("input", renderTaraneem);
  renderTaraneem();

  $$(".classroom-tabs [data-classroom-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      $$(".classroom-tabs [data-classroom-tab]").forEach((item) => item.classList.toggle("active", item === button));
      $$(".classroom-panel").forEach((panel) => panel.classList.toggle("active", panel.dataset.classroomPanel === button.dataset.classroomTab));
    });
  });

  const lessonContent = {
    "St. Antonius och bönen": ["Vecka 48", "I denna lektion pratar vi om bönen som ett möte med Gud och om hur St. Antonius gav ett enkelt och starkt exempel på ett liv i tro."],
    "Det himmelska livet": ["Vecka 47", "Lektionen visar hur kyrkans lära formar en vardag full av hopp, bön och medmänsklighet."],
    "Kyrkans heliga fader": ["Vecka 46", "Vi lär oss om kyrkans heliga fäder och hur deras kärlek till Kristus blev ett levande exempel."]
  };
  $("#demoLesson")?.addEventListener("change", (event) => {
    const title = event.target.selectedOptions[0].dataset.title;
    const [week, text] = lessonContent[title];
    $("#demoLessonWeek").textContent = week;
    $("#demoLessonTitle").textContent = title;
    $("#demoLessonText").textContent = text;
  });

  const members = [
    ["Davide", 100], ["Felo", 86], ["Toto", 71], ["Abanoub", 86], ["Nofair", 71],
    ["Gabriel", 57], ["Mattai", 100], ["Albert", 86], ["Aron", 71]
  ];
  const attendance = $("#demoAttendance");
  if (attendance) {
    members.forEach(([name, present]) => {
      const row = document.createElement("div");
      row.className = "attendance-member";
      row.innerHTML = `<span>${name}</span><div class="attendance-bar"><i style="width:${present}%"></i></div><strong>${present}%</strong>`;
      attendance.append(row);
    });
  }

  const individual = $("#demoStudent");
  function renderIndividual(name) {
    const target = $("#demoIndividual");
    if (!target) return;
    const percent = members.find(([member]) => member === name)?.[1] || 100;
    target.innerHTML = `<strong>${name}</strong><b>${percent}%</b><div>${Array.from({length:8}, (_, index) => `<span class="${index < Math.round(percent / 12.5) ? "present" : "absent"}">${index < Math.round(percent / 12.5) ? "✓" : "—"}</span>`).join("")}</div>`;
  }
  individual?.addEventListener("change", () => renderIndividual(individual.value));
  renderIndividual("Davide");

  const history = $("#demoHistoryChart");
  if (history) {
    [80, 60, 80, 70, 60, 80, 67].forEach((value, index) => {
      const bar = document.createElement("div");
      bar.innerHTML = `<span>${value}%</span><i style="height:${value}%"></i><small>${index + 8} nov</small>`;
      history.append(bar);
    });
  }

  const synaxEntries = $("#synaxEntries");
  if (synaxEntries) {
    const today = new Date();
    synaxEntries.innerHTML = `
      <article><span>Dagens helgon</span><h3>Helgonen för dagens koptiska datum</h3><p>Se dagens minnesdagar tillsammans med den valda koptiska kalenderdagen. Innehållet uppdateras när datumet ändras.</p></article>
      <article><span>Kyrkohistoria</span><h3>St. Takla-synaxarium</h3><p>Den officiella St-Takla-källan används för den fullständiga dagliga listan.</p></article>`;
  }
})();
