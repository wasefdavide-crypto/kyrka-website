from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit


ROOT = Path("/root").resolve()
ROOT_FILES = {
    "index.html", "coptic.css", "game-auth.js", "church-portal.js",
    "supabase-config.js", "synaxarium-data.js", "synaxarium-data-sv.js", "taraneem-data.js", "taraneem.js",
    "site-time.js", "arabizi.js", "editorial.css", "editorial.js",
    "church-background-light.png", "church-emblem-new.png", "church-emblem.jpg",
    "coptic-iconostasis.png", "coptic-pattern.svg", "fr-anthony.png",
    "fr-youhanna.png", "mina-youssef.png", "supabase-attendance.sql",
    "supabase-confession-bookings.sql", "supabase-game-friends.sql",
    "supabase-quiz.sql", "quiz-questions-seed.sql", "quiz-install.sql",
}
DIRECTORIES = {"dagens-hymn", "fonts", "quiz"}


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def allowed(self):
        path = unquote(urlsplit(self.path).path)
        parts = Path(path).parts
        if ".." in parts or any(part.startswith(".") for part in parts if part != "/"):
            return False
        relative = path.lstrip("/") or "index.html"
        target = (ROOT / relative).resolve()
        if not target.is_file() or ROOT not in target.parents:
            return False
        first = Path(relative).parts[0]
        return (relative in ROOT_FILES or first in DIRECTORIES) and target.is_relative_to(ROOT / first if first in DIRECTORIES else ROOT)

    def do_GET(self):
        if not self.allowed():
            return self.send_error(404)
        super().do_GET()

    def do_HEAD(self):
        if not self.allowed():
            return self.send_error(404)
        super().do_HEAD()


ThreadingHTTPServer(("127.0.0.1", 3033), Handler).serve_forever()
