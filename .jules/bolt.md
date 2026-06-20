## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).

## 2025-05-22 - [ReactMarkdown Re-render Optimization]
**Learning:** Defining inline component mappings in the `components` prop of `<ReactMarkdown>` causes React to unmount and remount all markdown elements on every single re-render, creating significant performance overhead, especially in interactive components like chat UI.
**Action:** Always extract the `components` object outside of the React render function (or use `useMemo`) so that the reference remains stable across re-renders.
