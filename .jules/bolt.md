## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).

## 2025-05-22 - [ReactMarkdown Rendering]
**Learning:** Defining the `components` map inline for `ReactMarkdown` creates a new object on every render. Because the object reference changes, React remounts all markdown nodes every time the parent re-renders (like when typing in a chat interface), causing significant performance degradation.
**Action:** Extract the `components` map outside the functional component definition to maintain referential stability.
