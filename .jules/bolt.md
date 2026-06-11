## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).

## 2023-10-25 - [ReactMarkdown Components Re-render Anti-pattern]
**Learning:** Defining inline `components` mappings within a React component's render function (like `<ReactMarkdown components={{...}}>`) causes React to unmount and remount every single overridden DOM node on every re-render, as the functions are re-created with new references. In contexts with frequent state updates (like typing in a chat input within the same component), this leads to severe performance degradation.
**Action:** Always define `components` mappings for ReactMarkdown (and similar prop-based render overrides) as constants outside the component definition or memoize them to preserve stable references across renders.
