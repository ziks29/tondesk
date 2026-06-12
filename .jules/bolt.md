## 2024-05-18 - Concurrent Content Extraction for Telegram Bot Deployment
**Learning:** During the deployment of a new Telegram bot (`src/app/api/bots/deploy/route.ts`), extracting content from user-provided URLs and files was performed sequentially using `for...of` loops. This created a performance bottleneck where I/O wait times accumulated O(N) rather than processing concurrently.
**Action:** When performing independent I/O operations (like fetching multiple URLs or reading multiple files) in backend API routes, always use `Promise.all()` to map them into an array of concurrent promises. This reduces latency from the sum of all operations to the latency of the slowest single operation.

## 2024-05-24 - Efficient Distinct Group Counting
**Learning:** When fetching distinct counts grouped by an identifier (e.g. unique users per bot), relying on `prisma.model.groupBy` and pulling all distinct combinations into Node.js can cause severe memory serialization bottlenecks as data sizes grow.
**Action:** Always use `prisma.$queryRaw` with `COUNT(DISTINCT "column")` directly in the database to aggregate counts efficiently. Ensure you use `Prisma.join(array)` for `IN` clauses to safely parameterize inputs and prevent SQL syntax errors when arrays are empty.
