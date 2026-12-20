(() => {
  const siteFonts = document.createElement("link");
  siteFonts.rel = "stylesheet";
  siteFonts.href = "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Newsreader:opsz,wght@6..72,300;6..72,400;6..72,500&display=swap";
  document.head.append(siteFonts);

  const themeStyle = document.createElement("link");
  themeStyle.rel = "stylesheet";
  themeStyle.href = new URL("site-theme.css", document.baseURI).href;
  document.head.append(themeStyle);

  function syncTheme() {
    const theme = localStorage.getItem("church-theme");
    if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
    else delete document.documentElement.dataset.theme;
  }
  syncTheme();
  window.addEventListener("storage", event => {
    if (event.key === "church-theme" || event.key === null) syncTheme();
  });

  const unavailable = {
    data: null,
    isPending: false,
    error: "Öppna spelet via hemsidan för att använda ditt konto."
  };

  try {
    window.CHURCH_GAME_SESSION = window.parent.CHURCH_GAME_AUTH || {
      getSnapshot: () => unavailable,
      subscribe: () => () => {}
    };
  } catch {
    window.CHURCH_GAME_SESSION = {
      getSnapshot: () => unavailable,
      subscribe: () => () => {}
    };
  }
})();
