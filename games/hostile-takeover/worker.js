import { LocalSession } from './session.js';

const session = new LocalSession();
// The provider only sends a new request after the previous one has settled.
self.onmessage = async ({ data: { method, args } }) => {
  try {
    const result = await session.run(method, args);
    self.postMessage({ result });
  } catch (error) {
    self.postMessage({ error: error.message || 'Game operation failed.' });
  }
};
self.postMessage({ ready: true });
