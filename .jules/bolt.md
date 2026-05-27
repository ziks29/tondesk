## 2024-05-18 - Concurrent Content Extraction for Telegram Bot Deployment
**Learning:** During the deployment of a new Telegram bot (`src/app/api/bots/deploy/route.ts`), extracting content from user-provided URLs and files was performed sequentially using `for...of` loops. This created a performance bottleneck where I/O wait times accumulated O(N) rather than processing concurrently.
**Action:** When performing independent I/O operations (like fetching multiple URLs or reading multiple files) in backend API routes, always use `Promise.all()` to map them into an array of concurrent promises. This reduces latency from the sum of all operations to the latency of the slowest single operation.

## 2024-05-27 - Node.js Aggregation Bottlenecks
**Learning:** In backend endpoints like `src/app/api/bots/list/route.ts`, doing a `groupBy` and manually summing distinct chat counts over large interaction sets creates massive arrays in Node.js and a large memory footprint, scaling linearly with unique interactions rather than just the number of bots.
**Action:** Always prefer computing aggregations like `COUNT(DISTINCT ...)` natively in the database (via `prisma.$queryRaw` or similar features when available) instead of shipping all rows/groups to Node.js for manual counting.
