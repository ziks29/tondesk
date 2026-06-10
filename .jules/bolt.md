## 2024-05-18 - Database DISTINCT counting for large aggregations
**Learning:** Fetching raw grouped data to count unique occurrences in memory (e.g., using `prisma.interaction.groupBy`) results in high data transfer and Node.js processing costs when row counts are large.
**Action:** When calculating distinct counts, always push the aggregation to the database using `prisma.$queryRaw` with `COUNT(DISTINCT "field")` and carefully cast the resulting `bigint` to `Number()` in TypeScript to avoid memory bottlenecks.

## 2024-05-18 - Concurrent Content Extraction for Telegram Bot Deployment
**Learning:** During the deployment of a new Telegram bot (`src/app/api/bots/deploy/route.ts`), extracting content from user-provided URLs and files was performed sequentially using `for...of` loops. This created a performance bottleneck where I/O wait times accumulated O(N) rather than processing concurrently.
**Action:** When performing independent I/O operations (like fetching multiple URLs or reading multiple files) in backend API routes, always use `Promise.all()` to map them into an array of concurrent promises. This reduces latency from the sum of all operations to the latency of the slowest single operation.
