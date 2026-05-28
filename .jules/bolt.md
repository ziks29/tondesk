## 2024-05-18 - Concurrent Content Extraction for Telegram Bot Deployment
**Learning:** During the deployment of a new Telegram bot (`src/app/api/bots/deploy/route.ts`), extracting content from user-provided URLs and files was performed sequentially using `for...of` loops. This created a performance bottleneck where I/O wait times accumulated O(N) rather than processing concurrently.
**Action:** When performing independent I/O operations (like fetching multiple URLs or reading multiple files) in backend API routes, always use `Promise.all()` to map them into an array of concurrent promises. This reduces latency from the sum of all operations to the latency of the slowest single operation.

## 2024-06-12 - Database Distinct Counts Optimization
**Learning:** Using `prisma.interaction.groupBy` with multiple columns (like `botId` and `chatId`) to fetch distinct user interactions fetches multiple rows per bot, forcing Node.js to iterate and manually count them, which creates memory and performance bottlenecks on large datasets.
**Action:** When calculating distinct counts, always use `prisma.$queryRaw` with `COUNT(DISTINCT column)` directly in the SQL database. This minimizes Node.js serialization and processing overhead, making the computation O(N) in the database and returning just one row per bot.
