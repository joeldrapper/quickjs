import {assert} from "./assert.js";

// instanceof walks a chain of bound functions recursively, and with a null
// prototype there is no Symbol.hasInstance call to check the stack for it
const bind = Function.prototype.bind;
let f = function() {};
Object.setPrototypeOf(f, null);
for (let i = 0; i < 100000; i++) {
    f = bind.call(f);
    delete f.name; // keeps bind() from building "bound bound ..." names
    Object.setPrototypeOf(f, null);
}

let result;
try {
    result = {} instanceof f;
} catch (e) {
    result = e;
}
// compilers that turn the recursion into a loop give the right answer
if (result !== false) {
    assert(result instanceof RangeError);
    assert(result.message, "Maximum call stack size exceeded");
}
