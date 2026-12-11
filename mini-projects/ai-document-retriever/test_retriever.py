import unittest
from retriever import BM25


class RetrieverTest(unittest.TestCase):
    docs = ["Invoices are generated in Odoo.", "The bug tracker uses JWT login."]

    def test_best_match_first(self):
        self.assertIn("JWT", BM25(self.docs).search("how does login work")[0][1])

    def test_no_match_returns_nothing(self):
        self.assertEqual(BM25(self.docs).search("weather"), [])


if __name__ == "__main__":
    unittest.main()
