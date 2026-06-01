## 2024-05-18 - Concurrent Content Extraction for Telegram Bot Deployment
**Learning:** During the deployment of a new Telegram bot (`src/app/api/bots/deploy/route.ts`), extracting content from user-provided URLs and files was performed sequentially using `for...of` loops. This created a performance bottleneck where I/O wait times accumulated O(N) rather than processing concurrently.
**Action:** When performing independent I/O operations (like fetching multiple URLs or reading multiple files) in backend API routes, always use `Promise.all()` to map them into an array of concurrent promises. This reduces latency from the sum of all operations to the latency of the slowest single operation.

## 2024-06-02 - Bounded Concurrency with Global Limits
**Learning:** When performing recursive I/O operations (like deep web crawling) bounded by a global limit (e.g., maxPages), bounded concurrent execution (using `Promise.all` in chunks) is safe and significantly faster than sequential processing, provided the limit-tracking counter (`state.pageCount`) is incremented synchronously *before* the first asynchronous yield (like `await fetch`).
**Action:** Use bounded chunking (`chunk.map()` + `Promise.all()`) instead of `for...of` loops for limit-constrained I/O to reduce latency from O(N) to O(N/chunk_size) while preserving strict quota enforcement.
