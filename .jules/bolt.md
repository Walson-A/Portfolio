## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).
## 2025-06-26 - [ReactMarkdown Inline Components Anti-Pattern]
**Learning:** Defining the `components` map inline inside the `ReactMarkdown` component causes a new object to be created on every render. Because of how `react-markdown` handles references, this leads to costly unmount/remount cycles of all markdown DOM nodes, creating significant performance overhead in highly interactive components like streaming chats.
**Action:** Always extract the `components` object outside of the React component's rendering scope (to the module level) to maintain a stable reference and prevent unnecessary DOM thrashing.
