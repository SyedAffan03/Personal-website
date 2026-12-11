"""BM25 document retriever: the retrieval step of a RAG pipeline, standard library only."""
import math
import re
import sys
from collections import Counter

STOP = set("a an and are as at be by did do does for from has have he his how in is it of on or "
           "that the to was what where which who with".split())


def tokens(text):
    words = re.findall(r"[a-z0-9]+", text.lower())
    return [w[:-1] if len(w) > 3 and w.endswith("s") else w for w in words if w not in STOP]


class BM25:
    def __init__(self, docs, k1=1.5, b=0.75):
        self.docs, self.k1, self.b = docs, k1, b
        self.tf = [Counter(tokens(d)) for d in docs]
        self.length = [sum(c.values()) for c in self.tf]
        self.average = sum(self.length) / max(len(docs), 1)
        self.df = Counter(term for c in self.tf for term in c)

    def search(self, query, top=3):
        scores = []
        for i, counts in enumerate(self.tf):
            score = 0.0
            for term in set(tokens(query)):
                if term not in counts:
                    continue
                idf = math.log(1 + (len(self.docs) - self.df[term] + 0.5) / (self.df[term] + 0.5))
                norm = self.k1 * (1 - self.b + self.b * self.length[i] / self.average)
                score += idf * counts[term] * (self.k1 + 1) / (counts[term] + norm)
            if score > 0:
                scores.append((score, self.docs[i]))
        return sorted(scores, reverse=True)[:top]


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit('usage: python retriever.py notes.txt "your question"')
    with open(sys.argv[1], encoding="utf-8") as f:
        passages = [p.strip() for p in f.read().split("\n") if p.strip()]
    for score, passage in BM25(passages).search(sys.argv[2]):
        print(f"{score:.2f}  {passage}")
