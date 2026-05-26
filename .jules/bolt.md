## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).

## 2026-05-26 - [Next.js Image Layering Deduplication]
**Learning:** When layering Next.js `<Image>` components to create a background blur effect using the same `src`, Next.js creates redundant image optimization URLs and causes duplicate network requests if the `sizes` prop does not match exactly between the layers.
**Action:** Always duplicate the exact `sizes` prop on the background blur `<Image>` element to match the foreground element to enable Next.js network request deduplication.
