## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).
## 2025-05-22 - [ReactMarkdown Re-render Optimization]
**Learning:** Defining inline React components for `react-markdown` props causes React to re-create function identities on every render (e.g., during typing in chat), resulting in costly unmount/remount cycles.
**Action:** Always move the component mapping constant outside of the main functional component rendering flow.
