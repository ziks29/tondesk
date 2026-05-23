## 2024-05-18 - Concurrent Content Extraction for Telegram Bot Deployment
**Learning:** During the deployment of a new Telegram bot (`src/app/api/bots/deploy/route.ts`), extracting content from user-provided URLs and files was performed sequentially using `for...of` loops. This created a performance bottleneck where I/O wait times accumulated O(N) rather than processing concurrently.
**Action:** When performing independent I/O operations (like fetching multiple URLs or reading multiple files) in backend API routes, always use `Promise.all()` to map them into an array of concurrent promises. This reduces latency from the sum of all operations to the latency of the slowest single operation.

## 2024-05-23 - Database-level distinct counting for performance
**Learning:** Using `prisma.interaction.groupBy` to fetch a large array of `botId`/`chatId` records into Node.js and manually calculating distinct counts consumes unnecessary memory and CPU overhead.
**Action:** Use `prisma.$queryRaw` with `COUNT(DISTINCT column)` instead, ensuring to use `Prisma.join()` to safely handle array inputs and explicitly casting results from `BigInt` to `Number`.
