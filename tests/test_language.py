"""Vérifie que chaque page principale charge le sélecteur de langue."""

from html.parser import HTMLParser
import json
from pathlib import Path
import re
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


class CourseText(HTMLParser):
    def __init__(self):
        super().__init__()
        self.content = False
        self.code_depth = 0
        self.fragments = []

    def handle_starttag(self, tag, attrs):
        if tag in ("main", "footer"):
            self.content = True
        if self.content and tag == "code":
            self.code_depth += 1

    def handle_endtag(self, tag):
        if self.content and tag == "code":
            self.code_depth -= 1
        if tag in ("main", "footer"):
            self.content = False

    def handle_data(self, data):
        text = data.strip()
        if self.content and not self.code_depth and any(c.isalpha() for c in text):
            self.fragments.append(text)


class LanguageMarkupTests(unittest.TestCase):
    def test_language_button_and_assets_on_each_page(self):
        for page in PAGES:
            with self.subTest(page=page):
                parser = LanguageMarkup()
                parser.feed((ROOT / page).read_text(encoding="utf-8"))
                self.assertEqual(len(parser.buttons), 1)
                self.assertIn("hidden", parser.buttons[0])
                self.assertIn("app.js?v=language-2", parser.scripts)
                if page in ("cours-debutant.html", "cours-intermediaire.html"):
                    self.assertLess(parser.scripts.index("course-translations.js?v=language-2"),
                                    parser.scripts.index("app.js?v=language-2"))
                self.assertIn("styles.css?v=language-1", parser.styles)

    def test_course_text_has_english_translations(self):
        entries = re.compile(r'^\s*("(?:\\.|[^"\\])*")\s*:\s*("(?:\\.|[^"\\])*")\s*,?\s*$', re.M)
        translations = {}
        for filename in ("app.js", "course-translations.js"):
            for key, value in entries.findall((ROOT / filename).read_text(encoding="utf-8")):
                translations[json.loads(key)] = json.loads(value)
        for page in ("cours-debutant.html", "cours-intermediaire.html"):
            with self.subTest(page=page):
                parser = CourseText()
                parser.feed((ROOT / page).read_text(encoding="utf-8"))
                missing = set(parser.fragments) - translations.keys() - {"Py"}
                self.assertEqual(missing, set())


if __name__ == "__main__":
    unittest.main()
