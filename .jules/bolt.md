## 2024-05-18 - Concurrent Content Extraction for Telegram Bot Deployment
**Learning:** During the deployment of a new Telegram bot (`src/app/api/bots/deploy/route.ts`), extracting content from user-provided URLs and files was performed sequentially using `for...of` loops. This created a performance bottleneck where I/O wait times accumulated O(N) rather than processing concurrently.
**Action:** When performing independent I/O operations (like fetching multiple URLs or reading multiple files) in backend API routes, always use `Promise.all()` to map them into an array of concurrent promises. This reduces latency from the sum of all operations to the latency of the slowest single operation.

## 2024-05-18 - Avoid Memory Leaks with Unique Count
**Learning:** Using `prisma.interaction.groupBy` to count distinct values (like `chatId` per `botId`) retrieves all grouped records into Node.js memory, which leads to huge memory bottlenecks when datasets scale.
**Action:** When calculating distinct counts, always use `prisma.$queryRaw` with `COUNT(DISTINCT)` and `Prisma.join()` for arrays. This offloads the computation to the database and drastically reduces data transfer volume. Remember to explicitly cast `bigint` counts to `Number`.
