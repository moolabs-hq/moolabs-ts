"use strict";
/**
 * Page<T> pagination — TypeScript port of _dx_pagination.py.
 *
 * Same contract as Python: list methods return a `Page<T>` that exposes
 * `.items` / `.nextCursor` / `.total` AND is iterable (across all pages,
 * lazily).
 *
 * Async-iterator instead of sync because each page fetch is an HTTP call;
 * Symbol.asyncIterator is the idiomatic JS way to express this. Customer
 * code:
 *
 *   for await (const item of page) {
 *     ...
 *   }
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.Page = void 0;
class Page {
    constructor(opts) {
        this.fetched = false;
        this.items = [...opts.items];
        this.nextCursor = opts.nextCursor ?? null;
        this.total = opts.total ?? null;
        this.fetchNext = opts.fetchNext ?? null;
    }
    /** Current-page length only (never triggers a fetch). Mirrors the
     *  Python __len__ semantics so `page.length` is safe to call. */
    get length() {
        return this.items.length;
    }
    /** Truthy when there are items on the CURRENT page (no fetch). */
    isNotEmpty() {
        return this.items.length > 0;
    }
    /** Async iteration yields items across ALL pages, fetching subsequent
     *  pages lazily. */
    async *[Symbol.asyncIterator]() {
        for (const item of this.items) {
            yield item;
        }
        // eslint-disable-next-line @typescript-eslint/no-this-alias
        let current = this;
        while (true) {
            if (current.nextCursor === null)
                return;
            if (current.fetchNext === null)
                return;
            if (current.fetched)
                return;
            current.fetched = true;
            const fn = current.fetchNext;
            current.fetchNext = null; // release ref for GC
            const next = await fn();
            if (next === null)
                return;
            for (const item of next.items) {
                yield item;
            }
            current = next;
        }
    }
    toString() {
        return `Page(items=<${this.items.length}>, nextCursor=${JSON.stringify(this.nextCursor)}, total=${this.total})`;
    }
    /** Terminal empty page factory for "no results" responses. */
    static empty() {
        return new Page({ items: [], nextCursor: null, total: 0, fetchNext: null });
    }
}
exports.Page = Page;
