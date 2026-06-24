## 2024-05-18 - Concurrent Content Extraction for Telegram Bot Deployment
**Learning:** During the deployment of a new Telegram bot (`src/app/api/bots/deploy/route.ts`), extracting content from user-provided URLs and files was performed sequentially using `for...of` loops. This created a performance bottleneck where I/O wait times accumulated O(N) rather than processing concurrently.
**Action:** When performing independent I/O operations (like fetching multiple URLs or reading multiple files) in backend API routes, always use `Promise.all()` to map them into an array of concurrent promises. This reduces latency from the sum of all operations to the latency of the slowest single operation.

## 2024-06-03 - Prevent Memory Bottlenecks in Unique Chat Counting
**Learning:** Using `prisma.interaction.groupBy` and fetching large datasets to count unique occurrences (like `chatId`) in Node.js creates memory and CPU bottlenecks.
**Action:** Always use `prisma.$queryRaw` with `COUNT(DISTINCT column)` in the database when counting distinct items over large datasets, ensuring to cast the result from `BigInt` to `Number`.
