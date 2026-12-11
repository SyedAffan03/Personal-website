# AI document retriever
The retrieval step of a RAG system, using BM25 with no dependencies.

    python retriever.py notes.txt "how do users sign in?"
    python -m unittest

Next step: replace BM25 with embeddings and pass the top passages to a language model.
