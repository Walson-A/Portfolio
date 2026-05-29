## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).
## 2025-05-29 - [React Markdown Optimization]
**Learning:** React Markdown components mappings defined inline within the render function of highly interactive components (like `AtlasChat` where input keystrokes trigger renders) causes the configuration object to be re-created on every render, leading to unnecessary teardowns and re-evaluations of the entire markdown tree.
**Action:** Extract static configuration objects like ReactMarkdown `components` prop outside of the component.
