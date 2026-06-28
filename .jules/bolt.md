## 2024-05-18 - Concurrent Content Extraction for Telegram Bot Deployment
**Learning:** During the deployment of a new Telegram bot (`src/app/api/bots/deploy/route.ts`), extracting content from user-provided URLs and files was performed sequentially using `for...of` loops. This created a performance bottleneck where I/O wait times accumulated O(N) rather than processing concurrently.
**Action:** When performing independent I/O operations (like fetching multiple URLs or reading multiple files) in backend API routes, always use `Promise.all()` to map them into an array of concurrent promises. This reduces latency from the sum of all operations to the latency of the slowest single operation.

## 2025-02-24 - Bounded Concurrent State Updates
**Learning:** When using bounded concurrency (`Promise.all` with chunks) for recursive tree crawling, global limits like `pageCount` and `visited` can be safely respected if they are incremented *synchronously* before the first asynchronous I/O operation (e.g., `await fetch`). The previous sequential design was overly cautious because it assumed state desynchronization would occur during network waits.
**Action:** Always verify if state changes occur before the first `await` tick. If they do, concurrent mapping (like `EXTRACTION_CHUNK_SIZE = 4`) is safe and should be preferred over sequential `for...of` loops to mitigate O(N) I/O latency.
