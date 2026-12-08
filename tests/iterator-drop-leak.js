import { assert } from "./assert.js";

// Values skipped by drop() must be freed when the source is a built-in
// iterator. Debug builds assert in JS_FreeRuntime if they leak.
function* gen() {
    yield {};
    yield {};
    yield "last";
}

const sources = [
    () => [{}, {}, "last"].values(),
    () => new Set([{}, {}, "last"]).values(),
    () => [{}, {}, "last"].values().map(x => x),
    gen,
];

for (const source of sources) {
    const it = source().drop(2);
    assert(it.next().value, "last");
    assert(it.next().done, true);
}
