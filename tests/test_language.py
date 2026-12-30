"""Vérifie que chaque page principale charge le sélecteur de langue."""

from html.parser import HTMLParser
from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]
PAGES = (
    "index.html", "cours-debutant.html", "cours-intermediaire.html",
    "exercices.html", "solutions-exercices-cc.html",
    "solutions-tp2.html", "solutions-tp3.html",
)


class LanguageMarkup(HTMLParser):
    def __init__(self):
        super().__init__()
        self.buttons = []
        self.scripts = []
        self.styles = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "button" and "language-toggle" in attrs.get("class", "").split():
            self.buttons.append(attrs)
        if tag == "script":
            self.scripts.append(attrs.get("src"))
        if tag == "link" and attrs.get("rel") == "stylesheet":
            self.styles.append(attrs.get("href"))


class LanguageMarkupTests(unittest.TestCase):
    def test_language_button_and_assets_on_each_page(self):
        for page in PAGES:
            with self.subTest(page=page):
                parser = LanguageMarkup()
                parser.feed((ROOT / page).read_text(encoding="utf-8"))
                self.assertEqual(len(parser.buttons), 1)
                self.assertIn("hidden", parser.buttons[0])
                self.assertIn("app.js?v=language-1", parser.scripts)
                self.assertIn("styles.css?v=language-1", parser.styles)


if __name__ == "__main__":
    unittest.main()
