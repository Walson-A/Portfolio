## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).
## 2024-05-21 - [Next.js Image Deduplication Optimization]
**Learning:** When using Next.js `<Image>` components to create a layered background blur effect with the exact same image source, omitting or providing different `sizes` props forces Next.js to generate different `srcsets` URLs. This prevents the browser from deduplicating the network requests, causing it to download the image twice.
**Action:** Always perfectly mirror the `sizes` prop on both the foreground image and the background blur image to ensure identical `srcsets` and enable browser-level caching and request deduplication.
