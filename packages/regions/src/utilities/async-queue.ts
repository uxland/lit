/**
 * Calls `executor` for each enqueued item, one at a time: while a call is running, new items wait.
 * When it ends it takes the last item enqueued, so that only the newest pending sync matters.
 */
export class AsyncQueue {
  private readonly queue: unknown[][] = [];
  private isProcessing = false;

  constructor(private readonly executor: (...args: any[]) => unknown) {}

  enqueueItem(...args: unknown[]): void {
    this.queue.push([...args]);
    this.tryProcessQueue();
  }

  async tryProcessQueue(): Promise<void> {
    if (this.isProcessing || !this.queue.length) return;
    this.isProcessing = true;
    const args = this.queue.pop() as unknown[];
    await this.executor(...args);
    this.isProcessing = false;
    this.tryProcessQueue();
  }
}
