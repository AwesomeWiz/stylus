import "server-only";
import { AsyncLocalStorage } from "node:async_hooks";
import { cache } from "react";

// React.cache handles Server Components but not independent route handlers.
// Only opt read-only handlers in. A write must never inherit an earlier decision.
const reads = new AsyncLocalStorage<Map<symbol, Promise<unknown>>>();

export function withReadScope<T>(run: () => Promise<T>) {
  return reads.run(new Map(), run);
}

export function requestRead<T>(load: () => Promise<T>) {
  const renderRead = cache(load);
  const key = Symbol();
  return () => {
    const scope = reads.getStore();
    if (!scope) return renderRead();
    const existing = scope.get(key);
    if (existing) return existing as Promise<T>;
    const pending = load();
    scope.set(key, pending);
    return pending;
  };
}
