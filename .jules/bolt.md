## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).
## 2025-05-24 - [React Render Loop Overhead]
**Learning:** React renders components that define custom inline component mappings (like `<ReactMarkdown components={{...}}>`) completely inefficiently. Defining object and functional component references inline inside the render loop causes `ReactMarkdown` to unmount and remount these custom mappings entirely on every state change (e.g. keystrokes).
**Action:** When a UI component requires prop mappings containing references to objects or functions, define them globally outside of the component to maintain referential equality and significantly eliminate rendering overhead.
