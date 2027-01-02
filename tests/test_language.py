"""Vérifie que chaque page principale charge le sélecteur de langue."""

from html.parser import HTMLParser
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import unittest


ROOT = Path(__file__).resolve().parents[1]
PAGES = (
    "index.html", "cours-debutant.html", "cours-intermediaire.html", "cours-avance.html",
    "exercices.html", "solutions-exercices-cc.html",
    "solutions-tp2.html", "solutions-tp3.html",
)


class LanguageMarkup(HTMLParser):
    def __init__(self):
        super().__init__()
        self.buttons = []
        self.scripts = []
        self.styles = []
        self.icons = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "button" and "language-toggle" in attrs.get("class", "").split():
            self.buttons.append(attrs)
        if tag == "script":
            self.scripts.append(attrs.get("src"))
        if tag == "link" and attrs.get("rel") == "stylesheet":
            self.styles.append(attrs.get("href"))
        if tag == "link" and attrs.get("rel") == "icon":
            self.icons.append(attrs.get("href"))


class CourseText(HTMLParser):
    def __init__(self):
        super().__init__()
        self.content = False
        self.code_depth = 0
        self.fragments = []
        self.images = []

    def handle_starttag(self, tag, attrs):
        if tag in ("main", "footer"):
            self.content = True
        if self.content and tag == "code":
            self.code_depth += 1
        if self.content and tag == "img":
            self.images.append(dict(attrs).get("alt"))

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
    @unittest.skipUnless(shutil.which("node"), "Node.js is required for JavaScript runtime tests")
    def test_quiz_feedback_tracks_language(self):
        subprocess.run(["node", str(ROOT / "tests/test_language_runtime.js")], check=True)

    @unittest.skipUnless(shutil.which("node"), "Node.js is required for JavaScript runtime tests")
    def test_playground_validation(self):
        env = {**os.environ, "PYTHON": sys.executable}
        subprocess.run(["node", str(ROOT / "tests/test_playground_runtime.js")], check=True, env=env)

    def test_author_profiles_are_present_in_app(self):
        app = (ROOT / "app.js").read_text(encoding="utf-8")
        self.assertIn("Mohamed Alfaki ABOUBACRINE ASSADEK", app)
        self.assertIn('class="profile-more"', app)
        for url in (
            "https://github.com/magaboubacrine",
            "https://magaboubacrine.github.io/",
            "https://cv.hal.science/magaboubacrine",
            "https://orcid.org/0000-0002-3281-1954",
            "https://arxiv.org/a/aboubacrineassadek_m_1.html",
            "https://www.linkedin.com/in/mohamed-alfaki-aboubacrine-assadek-ba402614b",
            "https://www.idref.fr/291702821",
        ):
            self.assertIn(url, app)

    def test_home_author_presentation(self):
        page = (ROOT / "index.html").read_text(encoding="utf-8")
        author = re.search(r'<section\b[^>]*\bid="auteur"[^>]*>(.*?)</section>', page, re.S)
        self.assertIsNotNone(author)
        section = author.group(1)
        self.assertIn("Mohamed Alfaki ABOUBACRINE ASSADEK", section)
        self.assertIn('href="https://magaboubacrine.github.io/"', section)
        parser = CourseText()
        parser.feed(f"<main>{section}</main>")
        app = (ROOT / "app.js").read_text(encoding="utf-8")
        for fragment in parser.fragments:
            if fragment != "Mohamed Alfaki ABOUBACRINE ASSADEK":
                self.assertIn(json.dumps(fragment, ensure_ascii=False) + ":", app)

    def test_exercise_page_has_progress_and_python_playground(self):
        page = (ROOT / "exercices.html").read_text(encoding="utf-8")
        self.assertIn('class="progress-panel"', page)
        self.assertIn('class="python-playground"', page)
        self.assertIn('id="python-code"', page)
        self.assertIn('id="python-output"', page)
        self.assertIn('class="progress-export"', page)
        self.assertIn('class="progress-import"', page)
        self.assertIn('id="challenge-select"', page)
        self.assertIn('class="challenge-check"', page)
        app = (ROOT / "app.js").read_text(encoding="utf-8")
        self.assertIn("python-course-progress", app)
        self.assertIn("python-course-code", app)
        self.assertIn("cdn.jsdelivr.net/pyodide", app)
        self.assertIn("completedQuizIndexes", app)
        self.assertIn("challengeTests", app)

    def test_language_button_and_assets_on_each_page(self):
        for page in PAGES:
            with self.subTest(page=page):
                parser = LanguageMarkup()
                parser.feed((ROOT / page).read_text(encoding="utf-8"))
                self.assertEqual(len(parser.buttons), 1)
                self.assertIn("hidden", parser.buttons[0])
                self.assertIn("app.js?v=language-17", parser.scripts)
                if page in ("cours-debutant.html", "cours-intermediaire.html"):
                    self.assertLess(parser.scripts.index("course-translations.js?v=language-17"),
                                    parser.scripts.index("app.js?v=language-17"))
                if page == "cours-avance.html":
                    self.assertLess(parser.scripts.index("advanced-translations.js?v=language-17"),
                                    parser.scripts.index("app.js?v=language-17"))
                for script in {
                    "exercices.html": ("practice-translations.js",),
                    "solutions-exercices-cc.html": ("solutions-translations.js", "assessment-translations.js"),
                    "solutions-tp2.html": ("solutions-translations.js",),
                    "solutions-tp3.html": ("solutions-translations.js",),
                }.get(page, ()):
                    self.assertLess(parser.scripts.index(f"{script}?v=language-17"),
                                    parser.scripts.index("app.js?v=language-17"))
                self.assertIn("styles.css?v=language-17", parser.styles)

    def test_every_html_page_has_a_favicon(self):
        for page in sorted(ROOT.glob("*.html")):
            with self.subTest(page=page.name):
                parser = LanguageMarkup()
                parser.feed(page.read_text(encoding="utf-8"))
                self.assertIn("favicon.svg", parser.icons)
        self.assertTrue((ROOT / "favicon.svg").is_file())

    def test_lesson_and_practice_text_has_english_translations(self):
        entries = re.compile(r'^\s*("(?:\\.|[^"\\])*")\s*:\s*("(?:\\.|[^"\\])*")\s*,?\s*$', re.M)
        dictionaries = {}
        for filename in ("app.js", "course-translations.js", "advanced-translations.js", "practice-translations.js",
                         "solutions-translations.js", "assessment-translations.js"):
            translations = {}
            for key, value in entries.findall((ROOT / filename).read_text(encoding="utf-8")):
                translations[json.loads(key)] = json.loads(value)
            dictionaries[filename] = translations
        dictionaries["solutions-translations.js"].update(
            {f"EXERCICE {n:02d}": f"EXERCISE {n:02d}" for n in range(1, 12)}
        )
        files = {
            "cours-debutant.html": ("course-translations.js",),
            "cours-intermediaire.html": ("course-translations.js",),
            "cours-avance.html": ("advanced-translations.js",),
            "exercices.html": ("practice-translations.js",),
            "solutions-exercices-cc.html": ("solutions-translations.js", "assessment-translations.js"),
            "solutions-tp2.html": ("solutions-translations.js",),
            "solutions-tp3.html": ("solutions-translations.js",),
        }
        for page, filenames in files.items():
            with self.subTest(page=page):
                translations = dict(dictionaries["app.js"])
                for filename in filenames:
                    translations.update(dictionaries[filename])
                parser = CourseText()
                parser.feed((ROOT / page).read_text(encoding="utf-8"))
                unchanged = {"Py", "print", "return", "input", "i", "N", "A", "d", "(A) = 0."}
                missing = set(parser.fragments) - translations.keys() - unchanged
                self.assertEqual(missing, set())
                for alt in parser.images:
                    self.assertIn(alt, dictionaries["solutions-translations.js"])


if __name__ == "__main__":
    unittest.main()
