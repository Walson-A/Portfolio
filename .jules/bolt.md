## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).

## 2025-05-22 - [ReactMarkdown Inline Components Re-Render Overhead]
**Learning:** Passing inline component mappings to the `components` prop of `ReactMarkdown` causes all custom markdown elements to completely unmount and remount on every parent re-render. In interactive components like `AtlasChat` where re-renders happen constantly (e.g., from typing indicators or new message chunks), this creates significant unnecessary DOM churn and blocking main thread work.
**Action:** Always extract static mapping objects like the one used for `ReactMarkdown`'s `components` prop outside of the functional component or wrap them in a stable `useMemo` to preserve reference equality across renders.
