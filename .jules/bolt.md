## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).

## 2025-05-21 - [ReactMarkdown Re-render Optimization]
**Learning:** Defining the `components` prop inline for `ReactMarkdown` (e.g., `components={{ strong: ... }}`) inside a rapidly updating component like a chat UI causes React to create new component references on every keystroke or frame. This forces React to unmount and remount the entire markdown tree, leading to severe input lag and high CPU usage.
**Action:** Always extract static `components` mappings for `ReactMarkdown` into a constant defined *outside* the render function to preserve object identity and enable React to efficiently reconcile updates.
