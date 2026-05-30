## 2024-05-18 - Concurrent Content Extraction for Telegram Bot Deployment
**Learning:** During the deployment of a new Telegram bot (`src/app/api/bots/deploy/route.ts`), extracting content from user-provided URLs and files was performed sequentially using `for...of` loops. This created a performance bottleneck where I/O wait times accumulated O(N) rather than processing concurrently.
**Action:** When performing independent I/O operations (like fetching multiple URLs or reading multiple files) in backend API routes, always use `Promise.all()` to map them into an array of concurrent promises. This reduces latency from the sum of all operations to the latency of the slowest single operation.

## 2024-05-30 - Database aggregation memory bottleneck
**Learning:** Using prisma.interaction.groupBy in combination with JS loops to manually count distinct entities (like unique users per bot) requires returning all distinct grouped records, creating massive Node.js memory overhead when handling millions of interactions.
**Action:** Use prisma.$queryRaw with COUNT(DISTINCT column) grouped by the parent entity ID to delegate aggregation entirely to the database, drastically reducing memory usage and data transfer.
