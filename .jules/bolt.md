## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).

## 2025-05-27 - [Next.js Image Network Deduplication]
**Learning:** When using Next.js `<Image>` components to create layered effects (e.g., a blurred background behind a foreground image) using the exact same source, if the `sizes` props do not match, Next.js generates different `srcSet` URLs. This forces the browser to make redundant network requests for the same image at different resolutions.
**Action:** Always mirror the `sizes` prop exactly on both Next.js `<Image>` elements when creating layered effects with the same source image to allow Next.js to generate identical URLs and the browser to deduplicate the network request.
