## 2024-05-18 - Concurrent Content Extraction for Telegram Bot Deployment
**Learning:** During the deployment of a new Telegram bot (`src/app/api/bots/deploy/route.ts`), extracting content from user-provided URLs and files was performed sequentially using `for...of` loops. This created a performance bottleneck where I/O wait times accumulated O(N) rather than processing concurrently.
**Action:** When performing independent I/O operations (like fetching multiple URLs or reading multiple files) in backend API routes, always use `Promise.all()` to map them into an array of concurrent promises. This reduces latency from the sum of all operations to the latency of the slowest single operation.

## 2026-06-09 - Parallelizing independent queries
**Learning:** Database queries like upserting a user and counting bots were executed sequentially in API routes, which accumulated network latency overhead.
**Action:** When executing independent database operations, use `Promise.all()` to run them concurrently. This reduces total latency to the latency of the slowest operation.
