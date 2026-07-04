## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).
## 2025-05-22 - [ReactMarkdown Re-render Optimization]
**Learning:** Defining inline object properties for the `components` prop in `ReactMarkdown` within the render cycle causes React to unmount and remount all those specific DOM nodes on every parent re-render (e.g. typing in the chat input).
**Action:** Extract inline markdown component mapping objects out of the render loop and define them statically at the module level.
