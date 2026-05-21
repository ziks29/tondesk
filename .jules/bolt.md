## 2024-05-18 - Concurrent Content Extraction for Telegram Bot Deployment
**Learning:** During the deployment of a new Telegram bot (`src/app/api/bots/deploy/route.ts`), extracting content from user-provided URLs and files was performed sequentially using `for...of` loops. This created a performance bottleneck where I/O wait times accumulated O(N) rather than processing concurrently.
**Action:** When performing independent I/O operations (like fetching multiple URLs or reading multiple files) in backend API routes, always use `Promise.all()` to map them into an array of concurrent promises. This reduces latency from the sum of all operations to the latency of the slowest single operation.

## 2024-05-22 - Efficient Distinct Counts via Database Aggregation
**Learning:** Using `prisma.interaction.groupBy` on large datasets to calculate distinct counts (like unique users per bot) requires fetching and iterating over all grouped rows in Node.js, causing unnecessary serialization overhead and memory consumption.
**Action:** To calculate distinct counts efficiently and avoid Node.js memory bottlenecks, use `prisma.$queryRaw` with `COUNT(DISTINCT)` directly in the database. Ensure to handle empty arrays correctly with an `if` check before using `Prisma.join()` to avoid SQL syntax errors.
