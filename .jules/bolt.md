## 2024-05-18 - Concurrent Content Extraction for Telegram Bot Deployment
**Learning:** During the deployment of a new Telegram bot (`src/app/api/bots/deploy/route.ts`), extracting content from user-provided URLs and files was performed sequentially using `for...of` loops. This created a performance bottleneck where I/O wait times accumulated O(N) rather than processing concurrently.
**Action:** When performing independent I/O operations (like fetching multiple URLs or reading multiple files) in backend API routes, always use `Promise.all()` to map them into an array of concurrent promises. This reduces latency from the sum of all operations to the latency of the slowest single operation.

## 2024-05-20 - Concurrent Database Queries in API Routes
**Learning:** Backend routes often perform multiple independent database operations, such as fetching user profiles and calculating aggregate counts (`prisma.user.upsert` and `prisma.bot.count`), sequentially. This results in the total latency being the sum of all queries.
**Action:** When optimizing backend routes, execute independent database operations concurrently using `Promise.all()` to reduce total latency to the duration of the slowest query, ensuring this parallelization does not bypass sequential security or state-mutating steps.
