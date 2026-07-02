## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).

## 2025-05-22 - [ReactMarkdown Rendering Optimization]
**Learning:** Defining custom component mappings inline within the `components` prop of `ReactMarkdown` (e.g., `components={{ p: ... }}`) creates a new object reference on every render. This forces React to unmount and remount all markdown nodes instead of updating them, causing significant performance overhead during text streaming or frequent updates.
**Action:** Always declare `ReactMarkdown` component mappings as static objects outside of the component render function to maintain stable references and enable efficient reconciliation.
