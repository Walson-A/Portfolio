## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).
## 2025-06-08 - [ReactMarkdown Re-renders]
**Learning:** Defining the `components` map inline for `ReactMarkdown` creates a new object reference on every render, causing the entire Markdown component tree to unmount and remount (especially costly during typing animations).
**Action:** Extract the `components` configuration object to a static constant outside the render function when using `ReactMarkdown` to maintain a stable reference and avoid wasteful renders.
