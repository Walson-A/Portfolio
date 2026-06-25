## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).
## 2025-06-25 - [ReactMarkdown Inline Components Anti-pattern]
**Learning:** Defining the `components` prop object inline within the `ReactMarkdown` render call causes a new object reference on every parent component re-render. This triggers a full unmount and remount of all markdown-rendered nodes, severely impacting performance during interactions (like typing in a chat).
**Action:** Always define the `components` mapping object outside of the React render function (or memoize it with `useMemo`) to maintain a stable reference and avoid redundant unmounting/remounting.
