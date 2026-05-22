## 2024-05-18 - Concurrent Content Extraction for Telegram Bot Deployment
**Learning:** During the deployment of a new Telegram bot (`src/app/api/bots/deploy/route.ts`), extracting content from user-provided URLs and files was performed sequentially using `for...of` loops. This created a performance bottleneck where I/O wait times accumulated O(N) rather than processing concurrently.
**Action:** When performing independent I/O operations (like fetching multiple URLs or reading multiple files) in backend API routes, always use `Promise.all()` to map them into an array of concurrent promises. This reduces latency from the sum of all operations to the latency of the slowest single operation.

## 2024-05-20 - Database Distinct Count vs Node.js Iteration
**Learning:** Using `prisma.interaction.groupBy` to group by `botId` and `chatId` to calculate unique users causes memory bottlenecks and high serialization costs in Node.js because it returns every unique combination as a separate row from the database.
**Action:** When calculating distinct counts across large datasets, use `prisma.$queryRaw` with `COUNT(DISTINCT "columnName")` directly in the database. This offloads the work to the DB engine and returns only the final aggregated counts, saving memory and processing time. Ensure results are cast to `Number()` to handle BigInt returns.
