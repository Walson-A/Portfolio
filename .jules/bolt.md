## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).

## 2025-05-21 - [React Component Performance]
**Learning:** Passing inline objects containing component functions to the `components` prop in libraries like `react-markdown` causes costly and completely unnecessary unmount/remount cycles of all markdown elements on every re-render of the parent component (e.g. typing in a chat box).
**Action:** Always extract and hoist the component mappings object outside of the React render function to provide a stable reference and eliminate redundant React lifecycle churn.
