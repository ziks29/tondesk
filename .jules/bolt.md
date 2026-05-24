## 2024-05-18 - Concurrent Content Extraction for Telegram Bot Deployment
**Learning:** During the deployment of a new Telegram bot (`src/app/api/bots/deploy/route.ts`), extracting content from user-provided URLs and files was performed sequentially using `for...of` loops. This created a performance bottleneck where I/O wait times accumulated O(N) rather than processing concurrently.
**Action:** When performing independent I/O operations (like fetching multiple URLs or reading multiple files) in backend API routes, always use `Promise.all()` to map them into an array of concurrent promises. This reduces latency from the sum of all operations to the latency of the slowest single operation.

## 2024-05-24 - Efficient Unique Counts via Database
**Learning:** Using `prisma.interaction.groupBy` with multiple columns (like `botId` and `chatId`) to calculate a distinct count forces the database to return every unique combination across the app, loading massive datasets into the Node.js process and causing memory bottlenecks.
**Action:** To calculate distinct counts efficiently, use `prisma.$queryRaw` with `COUNT(DISTINCT column)` directly in the database (e.g., `SELECT "botId", COUNT(DISTINCT "chatId")`). This delegates the computation to the database, drastically reducing data transfer and Node.js processing costs. Always cast the result to `Number()` to handle BigInt compatibility.
