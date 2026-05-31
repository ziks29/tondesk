## 2024-05-18 - Concurrent Content Extraction for Telegram Bot Deployment
**Learning:** During the deployment of a new Telegram bot (`src/app/api/bots/deploy/route.ts`), extracting content from user-provided URLs and files was performed sequentially using `for...of` loops. This created a performance bottleneck where I/O wait times accumulated O(N) rather than processing concurrently.
**Action:** When performing independent I/O operations (like fetching multiple URLs or reading multiple files) in backend API routes, always use `Promise.all()` to map them into an array of concurrent promises. This reduces latency from the sum of all operations to the latency of the slowest single operation.

## 2024-05-18 - Avoid Large Data Transfers for Distinct Counts
**Learning:** Using `prisma.interaction.groupBy` to aggregate unique interactions by `botId` and `chatId` fetches every distinct grouping to Node.js, causing high memory usage and data transfer costs on large datasets.
**Action:** Use `prisma.$queryRaw` with `COUNT(DISTINCT "chatId")` to compute the count directly in the database. Ensure arrays in IN clauses are parameterized via `Prisma.join()` and not empty. Cast `BigInt` count results to `Number()`.
