## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).

## 2025-05-21 - [React Component Remounts from Inline Props]
**Learning:** Defining objects or functions (like the `components` map for `ReactMarkdown`) inline inside a React component's render loop causes those objects to be recreated on every render. For complex components like markdown renderers, this leads to expensive unmount/remount cycles.
**Action:** Always extract stable reference objects (like component mappings or static configuration objects) outside of the React functional component definition to ensure their references remain stable across re-renders.
