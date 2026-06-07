## 2024-05-18 - Concurrent Content Extraction for Telegram Bot Deployment
**Learning:** During the deployment of a new Telegram bot (`src/app/api/bots/deploy/route.ts`), extracting content from user-provided URLs and files was performed sequentially using `for...of` loops. This created a performance bottleneck where I/O wait times accumulated O(N) rather than processing concurrently.
**Action:** When performing independent I/O operations (like fetching multiple URLs or reading multiple files) in backend API routes, always use `Promise.all()` to map them into an array of concurrent promises. This reduces latency from the sum of all operations to the latency of the slowest single operation.

## 2024-05-24 - Database Aggregation for Distinct Counts
**Learning:** In `src/app/api/bots/list/route.ts`, obtaining distinct chat counts across multiple bots was done by fetching a large dataset via `prisma.interaction.groupBy` and manually counting in Node.js. This creates a data transfer and Node.js memory bottleneck as the number of interactions grows.
**Action:** When calculating distinct counts, push the aggregation down to the database using `prisma.$queryRaw` with `COUNT(DISTINCT column)`. This drastically reduces serialization costs and Node.js memory usage. Remember to check for empty arrays before using `IN` clauses with `Prisma.join()` to avoid SQL syntax errors.
