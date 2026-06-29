## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).
## 2025-05-21 - [ReactMarkdown Inline Components Anti-Pattern]
**Learning:** Defining inline component mappings directly in the `components` prop of `<ReactMarkdown>` causes React to unmount and remount every single overridden HTML element (e.g., `<a>`, `<p>`) on every component re-render, as the component references change.
**Action:** Always extract the `components` mapping object outside of the functional component render block (or use `useMemo` if it strictly requires component props) to maintain stable references and avoid costly DOM thrashing.
