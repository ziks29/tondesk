## 2024-05-18 - Concurrent Content Extraction for Telegram Bot Deployment
**Learning:** During the deployment of a new Telegram bot (`src/app/api/bots/deploy/route.ts`), extracting content from user-provided URLs and files was performed sequentially using `for...of` loops. This created a performance bottleneck where I/O wait times accumulated O(N) rather than processing concurrently.
**Action:** When performing independent I/O operations (like fetching multiple URLs or reading multiple files) in backend API routes, always use `Promise.all()` to map them into an array of concurrent promises. This reduces latency from the sum of all operations to the latency of the slowest single operation.

## 2024-05-18 - Database Side Aggregation over Node.js Looping
**Learning:** In `src/app/api/bots/list/route.ts`, fetching distinct user counts was performed by grouping and returning all unique combinations of `botId` and `chatId`, then iterating in Node.js to aggregate. This creates high memory usage and overhead as data grows.
**Action:** Always use `prisma.$queryRaw` with `COUNT(DISTINCT column)` to shift aggregation work to the database engine. This returns only a single summary row per grouping parameter, significantly reducing both data transfer and serialization latency.
