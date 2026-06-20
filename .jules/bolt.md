## 2024-05-18 - Concurrent Content Extraction for Telegram Bot Deployment
**Learning:** During the deployment of a new Telegram bot (`src/app/api/bots/deploy/route.ts`), extracting content from user-provided URLs and files was performed sequentially using `for...of` loops. This created a performance bottleneck where I/O wait times accumulated O(N) rather than processing concurrently.
**Action:** When performing independent I/O operations (like fetching multiple URLs or reading multiple files) in backend API routes, always use `Promise.all()` to map them into an array of concurrent promises. This reduces latency from the sum of all operations to the latency of the slowest single operation.

## 2024-05-19 - Database Push-down for Distinct Counts
**Learning:** Using `prisma.interaction.groupBy` over multiple columns (like `botId` and `chatId`) to count distinct elements forces the database and Node.js to fetch and iterate over many distinct rows, creating a memory and serialization bottleneck.
**Action:** To calculate distinct counts efficiently, use `prisma.$queryRaw` with `COUNT(DISTINCT)` directly in the database and explicitly cast the bigint results to `Number()`. For `IN` clauses with raw queries, use `Prisma.join(array)` ensuring the array is not empty.
