## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).

## 2025-05-22 - [ReactMarkdown Rendering Overhead]
**Learning:** Passing an inline object of component definitions to `ReactMarkdown`'s `components` prop in React causes the object to be re-created on every render. This forces React to unmount and completely remount all parsed DOM nodes within the markdown tree during state updates (like typing in a chat window), leading to massive performance overhead.
**Action:** Always extract static mapping objects like `ReactMarkdown` `components` outside the component's render function or memoize them using `useMemo` to keep their referential identity stable.
