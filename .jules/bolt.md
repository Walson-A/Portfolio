## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).

## 2024-05-23 - Deduplicate Next.js Image Network Requests
**Learning:** Using layered `Next.js <Image>` components for blurred backgrounds and sharp foregrounds with the same image source will generate redundant network requests if the `sizes` props differ, wasting bandwidth and ignoring browser deduplication.
**Action:** Always mirror the `sizes` prop from the foreground `<Image>` exactly to the background `<Image>` when creating this layered effect to ensure Next.js yields the identical image URL.
