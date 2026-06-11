## 2024-05-18 - Concurrent Content Extraction for Telegram Bot Deployment
**Learning:** During the deployment of a new Telegram bot (`src/app/api/bots/deploy/route.ts`), extracting content from user-provided URLs and files was performed sequentially using `for...of` loops. This created a performance bottleneck where I/O wait times accumulated O(N) rather than processing concurrently.
**Action:** When performing independent I/O operations (like fetching multiple URLs or reading multiple files) in backend API routes, always use `Promise.all()` to map them into an array of concurrent promises. This reduces latency from the sum of all operations to the latency of the slowest single operation.

## 2024-05-18 - Efficient Distinct Counts in Prisma
**Learning:** Using \`prisma.interaction.groupBy\` to count distinct values (like \`chatId\` per \`botId\`) fetches all grouped combinations into Node.js, causing severe memory bottlenecks for large datasets.
**Action:** When calculating distinct counts, always use \`prisma.$queryRaw\` with \`COUNT(DISTINCT column)\` to execute the aggregation directly in the database. Ensure to check if the array passed to \`Prisma.join()\` is non-empty to avoid SQL syntax errors, and explicitly cast the resulting \`BigInt\` count to \`Number()\`.
