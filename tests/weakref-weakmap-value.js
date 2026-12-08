import {assert} from "./assert.js"

// A WeakRef that is only reachable through a WeakMap value or a
// FinalizationRegistry token of its own symbol target is freed while
// the symbol's weak references are being cleared.

{
    const wm = new WeakMap()
    ;(function() {
        const s = Symbol("k")
        wm.set(s, new WeakRef(s))
    })()
}

{
    const fr = new FinalizationRegistry(() => {})
    ;(function() {
        const s = Symbol("k")
        fr.register(s, 0, new WeakRef(s))
    })()
}

{
    const wm = new WeakMap()
    let ref
    ;(function() {
        const s = Symbol("k")
        ref = new WeakRef(s)
        wm.set(s, [new WeakRef(s), ref, new WeakRef(s)])
    })()
    assert(ref.deref(), undefined)
}
