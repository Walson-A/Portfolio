## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).

## 2025-05-25 - [Next.js Image Deduplication]
**Learning:** Next.js `<Image>` components using the same `src` but different (or missing) `sizes` props are treated as distinct image generation requests, leading to duplicate image downloads by the browser.
**Action:** When implementing layered image effects (like a blurred background image behind the main image), always mirror the `sizes` prop exactly on both components so the browser can deduplicate the network request.
