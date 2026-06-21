## 2024-05-18 - Concurrent Content Extraction for Telegram Bot Deployment
**Learning:** During the deployment of a new Telegram bot (`src/app/api/bots/deploy/route.ts`), extracting content from user-provided URLs and files was performed sequentially using `for...of` loops. This created a performance bottleneck where I/O wait times accumulated O(N) rather than processing concurrently.
**Action:** When performing independent I/O operations (like fetching multiple URLs or reading multiple files) in backend API routes, always use `Promise.all()` to map them into an array of concurrent promises. This reduces latency from the sum of all operations to the latency of the slowest single operation.

## 2024-05-18 - Replacing prisma.groupBy with native SQL for distinct counts
**Learning:** Using `prisma.interaction.groupBy` to fetch all distinct combinations of `botId` and `chatId` across multiple bots into Node.js memory creates a massive bottleneck and potential OOM crashes when user counts are high.
**Action:** Always use `prisma.$queryRaw` with `COUNT(DISTINCT "chatId")` directly in the database rather than fetching and looping over large datasets. Ensure results are explicitly cast to `Number()` to handle `BigInt` correctly.
