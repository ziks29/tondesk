## 2024-05-18 - Concurrent Content Extraction for Telegram Bot Deployment
**Learning:** During the deployment of a new Telegram bot (`src/app/api/bots/deploy/route.ts`), extracting content from user-provided URLs and files was performed sequentially using `for...of` loops. This created a performance bottleneck where I/O wait times accumulated O(N) rather than processing concurrently.
**Action:** When performing independent I/O operations (like fetching multiple URLs or reading multiple files) in backend API routes, always use `Promise.all()` to map them into an array of concurrent promises. This reduces latency from the sum of all operations to the latency of the slowest single operation.

## 2026-06-05 - Database-Level COUNT(DISTINCT) over App-Level Loop
**Learning:** Using `prisma.interaction.groupBy` to fetch arrays of grouped datasets merely to calculate unique user counts per bot caused significant Node.js memory overhead and unnecessary data serialization. The result array scales with the number of user/bot connections, which bottlenecked performance.
**Action:** To calculate distinct counts efficiently and avoid Node.js memory bottlenecks, always use `prisma.$queryRaw` with `COUNT(DISTINCT)` directly in the database rather than fetching and looping over large datasets grouped with `prisma.interaction.groupBy`. Cast result counts to `Number()` for strict typing.
