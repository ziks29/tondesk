## 2024-05-18 - Concurrent Content Extraction for Telegram Bot Deployment
**Learning:** During the deployment of a new Telegram bot (`src/app/api/bots/deploy/route.ts`), extracting content from user-provided URLs and files was performed sequentially using `for...of` loops. This created a performance bottleneck where I/O wait times accumulated O(N) rather than processing concurrently.
**Action:** When performing independent I/O operations (like fetching multiple URLs or reading multiple files) in backend API routes, always use `Promise.all()` to map them into an array of concurrent promises. This reduces latency from the sum of all operations to the latency of the slowest single operation.

## 2024-05-18 - Database-level COUNT(DISTINCT) for Large Datasets
**Learning:** Using `prisma.interaction.groupBy` to fetch all unique combinations of `botId` and `chatId` just to count unique users creates a severe Node.js memory and serialization bottleneck when the interaction volume is high.
**Action:** Always use `prisma.$queryRaw` with `COUNT(DISTINCT "column")` directly in the database to calculate distinct counts efficiently, offloading the heavy lifting to SQLite/Postgres and drastically reducing data transfer overhead. Remember to cast the returned `bigint` counts to `Number()`.
