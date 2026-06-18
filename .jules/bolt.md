## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).
## 2025-06-18 - [ReactMarkdown Re-render Optimization]
**Learning:** Defining inline component mappings in the `components` prop of `<ReactMarkdown>` causes React to re-create the functional components on every single render. For a chat interface where the state changes frequently (e.g., typing indicator or message streaming), this leads to excessive unmount/remount cycles and significantly degrades performance.
**Action:** Always extract the `components` mapping object outside of the functional component to ensure stable references across re-renders.
