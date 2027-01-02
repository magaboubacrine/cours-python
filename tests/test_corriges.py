"""Vérification des programmes Python publiés dans les corrigés HTML."""

import contextlib
from html.parser import HTMLParser
import io
from pathlib import Path
import unittest
from unittest.mock import patch

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np


ROOT = Path(__file__).resolve().parents[1]


class CodeParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_pre = False
        self.in_code = False
        self.blocks = []

    def handle_starttag(self, tag, attrs):
        if tag == "pre":
            self.in_pre = True
        elif tag == "code" and self.in_pre:
            self.in_code = True
            self.blocks.append("")

    def handle_endtag(self, tag):
        if tag == "pre":
            self.in_pre = False
        elif tag == "code":
            self.in_code = False

    def handle_data(self, data):
        if self.in_code:
            self.blocks[-1] += data


class CorrigesTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.examples = {}
        cls.plots = {}
        for filename, count in (("solutions-exercices-cc.html", 6),
                                ("solutions-tp2.html", 9),
                                ("solutions-tp3.html", 11)):
            parser = CodeParser()
            parser.feed((ROOT / filename).read_text(encoding="utf-8"))
            if len(parser.blocks) != count:
                raise AssertionError(f"{filename} : {len(parser.blocks)} programmes au lieu de {count}")
            examples = []
            plots = []
            for index, code in enumerate(parser.blocks, 1):
                plt.close("all")
                figures_at_show = []

                def capture_show():
                    figures_at_show.extend(plt.get_fignums())

                namespace = {}
                with contextlib.redirect_stdout(io.StringIO()), patch.object(plt, "show", capture_show):
                    exec(compile(code, f"{filename}:{index}", "exec"), namespace)
                examples.append(namespace)
                plots.append(figures_at_show)
            cls.examples[filename] = examples
            cls.plots[filename] = plots
        plt.close("all")

    def test_coeur_affiche_une_figure_et_reproduit_estimation(self):
        example = self.examples["solutions-exercices-cc.html"][0]
        self.assertTrue(self.plots["solutions-exercices-cc.html"][0])
        self.assertAlmostEqual(example["aire"], 3.14364)
        self.assertTrue(example["ax"].collections)

    def test_des_et_interpolation(self):
        dice, interpolation = self.examples["solutions-exercices-cc.html"][1:3]
        self.assertAlmostEqual(dice["probadefi"](5, 20_000, np.random.default_rng(42)), 0.04, delta=0.02)
        self.assertAlmostEqual(interpolation["IF"](lambda x: x*x, 0, 1, 4, [2]*4), 1/3)
        with self.assertRaises(ValueError):
            interpolation["tracerIF"](lambda x: x, 0, 1, 1, [1.5])

    def test_suite_et_marche(self):
        suite, marche = self.examples["solutions-exercices-cc.html"][4:6]
        self.assertAlmostEqual(suite["suiteV"]([0, 1], [0.5, 0.5], 30), 2/3, places=8)
        self.assertAlmostEqual(suite["beta"].real, -2/3)
        self.assertAlmostEqual(suite["beta"].imag, 7/(6*np.sqrt(2)))
        with self.assertRaises(ValueError):
            suite["suiteV"]([0, 1], [0.5, 0.5], -1)
        with self.assertRaises(ValueError):
            suite["suiteU"]([1, 0], 2)
        path = marche["marche_drift"](100, 1, 0.1)
        self.assertEqual(len(path), 101)
        self.assertAlmostEqual(path[-1], 110)
        with self.assertRaises(ValueError):
            marche["marche_drift"](5, 1.1, 0)

    def test_equations_pgcd_et_partitions(self):
        examples = self.examples["solutions-tp2.html"]
        roots = examples[0]["solEquationD2R"]
        self.assertEqual(roots(1, -3, 2), [1.0, 2.0])
        self.assertEqual(roots(1, 0, 4), [])
        pgcd = examples[3]["pgcd"]
        with contextlib.redirect_stdout(io.StringIO()):
            self.assertEqual(pgcd(-12, -8), 4)
        partition = examples[8]["estPartition"]
        self.assertTrue(partition(5, [3, 2]))
        self.assertFalse(partition(5, [2.5, 2.5]))

    def test_premiers_et_decimales(self):
        examples = self.examples["solutions-tp2.html"]
        sieve = examples[7]["eratosthene"]
        for n in range(-2, 80):
            self.assertEqual(sieve(n), examples[7]["nbpremiers"](n))
        with self.assertRaises(ValueError):
            examples[4]["eulerDecimalesExactes"](-1)

    def test_matrices_et_reflexion(self):
        examples = self.examples["solutions-tp3.html"]
        determinant = examples[0]["determinant"]
        for matrix in ([[0, 1], [1, 0]], [[2, 4], [1, 2]], [[3, 1], [2, 4]]):
            self.assertAlmostEqual(determinant(matrix), np.linalg.det(matrix))
        self.assertTrue(np.allclose(examples[1]["circulante_produit"]([1, 2, 3]),
                                    examples[1]["circulante_decalage"]([1, 2, 3])))
        length = examples[4]["longueur_avant_intersection"]
        self.assertGreater(length(1, np.array([-1.0, 0.0]), 10), 0)
        self.assertAlmostEqual(examples[6]["detNd"](np.array([[2, 3], [4, 5]])), -2)
        with self.assertRaises(ValueError):
            examples[9]["puissMat"](np.eye(2), -1)

    def test_tous_les_exemples_des_cours_et_entrainements(self):
        for filename in ("cours-debutant.html", "cours-intermediaire.html", "exercices.html"):
            parser = CodeParser()
            parser.feed((ROOT / filename).read_text(encoding="utf-8"))
            for index, code in enumerate(parser.blocks, 1):
                with self.subTest(page=filename, exemple=index):
                    namespace = {}
                    with contextlib.redirect_stdout(io.StringIO()), patch.object(plt, "show"):
                        exec(compile(code, f"{filename}:{index}", "exec"), namespace)
                    if "solution" in namespace and "A" in namespace:
                        self.assertTrue(np.allclose(namespace["A"] @ namespace["solution"], namespace["b"]))
                    if "estimer_aire" in namespace:
                        self.assertEqual(len(namespace["estimations"]), 5)
                        self.assertTrue(np.all(np.abs(namespace["estimations"] - np.pi) < 0.1))
                    plt.close("all")

    def test_exemples_graphiques_affiches(self):
        cc_plots = self.plots["solutions-exercices-cc.html"]
        for index in (0, 2, 3, 4, 5):
            self.assertTrue(cc_plots[index], f"CC : graphique absent dans l'exercice {index + 1}")
        tp_plots = self.plots["solutions-tp3.html"]
        for index in (2, 3, 4, 5):
            self.assertTrue(tp_plots[index], f"Graphique absent dans l'exercice {index + 1}")

    def test_exemples_avances(self):
        parser = CodeParser()
        parser.feed((ROOT / "cours-avance.html").read_text(encoding="utf-8"))
        examples = []
        for index, code in enumerate(parser.blocks, 1):
            namespace = {}
            with contextlib.redirect_stdout(io.StringIO()):
                exec(compile(code, f"cours-avance.html:{index}", "exec"), namespace)
            examples.append(namespace)

        first_passage = examples[0]["premier_passage"]
        self.assertEqual(first_passage([0, 1, 1, 2], 2), 3)
        self.assertEqual(first_passage([1, 0, 1], 1), 2)
        self.assertIsNone(first_passage([1, 0, 0], 1))
        self.assertIsNone(first_passage([], 1))

        ergodic = examples[1]
        spectral = examples[2]
        continuous = examples[3]
        gillespie = examples[4]
        periodic = examples[5]
        classification = examples[6]
        jump = examples[7]
        expected = np.array([2/7, 3/7, 2/7])
        self.assertTrue(np.allclose(expected @ ergodic["P"], expected))
        self.assertAlmostEqual(ergodic["frequence"][-1], expected[2], delta=0.05)
        self.assertTrue(np.allclose(np.sort(np.linalg.eigvals(spectral["P"])),
                                    [-1/6, 1/2, 1]))
        self.assertTrue(np.allclose(continuous["pi"] @ continuous["Q"], 0))
        self.assertTrue(np.allclose(continuous["pi"], [5/9, 5/18, 1/6]))
        self.assertTrue(np.allclose(gillespie["temps"] / gillespie["t_max"],
                                    continuous["pi"], atol=0.05))
        self.assertTrue(np.allclose(periodic["P"] @ periodic["P"] @ periodic["P"], np.eye(3)))
        self.assertTrue(np.allclose(periodic["cesaro"], periodic["Pi"]))
        self.assertTrue(np.array_equal(classification["communicants"],
                                       [[True, True, False], [True, True, False],
                                        [False, False, True]]))
        self.assertTrue(classification["accessible"][2, 0])
        self.assertFalse(classification["accessible"][0, 2])
        self.assertTrue(np.allclose(jump["Ptilde"].sum(axis=1), [1, 1, 1]))
        self.assertTrue(np.allclose(jump["pi"] @ jump["Q"], 0))


if __name__ == "__main__":
    unittest.main()
