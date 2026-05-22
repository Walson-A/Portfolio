## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).
## 2025-05-22 - [Next.js Image Deduplication for Blurred Backgrounds]
**Learning:** Next.js `<Image fill />` without `sizes` defaults to `100vw`. When layering a blurred background image behind a foreground image (same `src`), omitting `sizes` on the background causes Next.js to generate two different URLs, forcing the browser to download a massive `100vw` image just for the blur, wasting bandwidth.
**Action:** Always mirror the exact `sizes` prop on both the blurred background and foreground `<Image>` components. This generates identical Next.js optimized URLs, allowing the browser to deduplicate the network request and download the image only once.
