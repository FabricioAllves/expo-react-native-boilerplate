type Listener = () => void;

const listeners = new Set<Listener>();

export const authEvents = {
  onUnauthorized(cb: Listener): () => void {
    listeners.add(cb);
    return () => {
      listeners.delete(cb);
    };
  },
  emitUnauthorized(): void {
    for (const cb of listeners) cb();
  },
};
