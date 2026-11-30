import {expect} from '@open-wc/testing';
import {AsyncQueue} from '../../../src/utilities/async-queue.js';

describe('AsyncQueue', () => {
  it('calls the executor with the enqueued arguments', async () => {
    const calls: unknown[][] = [];
    const queue = new AsyncQueue((...args) => calls.push(args));
    queue.enqueueItem(1, 'a');
    await Promise.resolve();
    expect(calls).to.deep.equal([[1, 'a']]);
  });

  it('runs one call at a time and then takes the last item enqueued', async () => {
    const calls: number[] = [];
    let release!: () => void;
    const queue = new AsyncQueue(async (n: number) => {
      calls.push(n);
      if (n === 1) await new Promise<void>(resolve => (release = resolve));
    });
    queue.enqueueItem(1);
    queue.enqueueItem(2);
    queue.enqueueItem(3);
    expect(calls).to.deep.equal([1]);
    release();
    await new Promise(resolve => setTimeout(resolve));
    expect(calls).to.deep.equal([1, 3, 2]);
  });
});
