const stack = require("./../../src/data_structure/stack");
const { isEmpty, push, pop, peek, size, clear, values } = stack();

beforeEach(() => {
    clear()
})

test("new stack is always empty", () => {
    expect(isEmpty()).toBe(true)
})

test("push value into new stack, stack is not empty", () => {

    push("Ghost")
    expect(isEmpty()).toBe(false)
})

test("push value, pop then stack is empty", () => {

    push("Ghost")
    pop()
    expect(isEmpty()).toBe(true)
})

test("push x, push y, pop then stack is not empty", () => {

    push("Ghost")
    push("Tommy")
    pop()
    expect(isEmpty()).toBe(false)
})

test("push x, pop returns x", () => {

    push("Ghost")
    expect(pop()).toBe("Ghost")
})

test("push x, push y, pop returns y", () => {

    push("Ghost")
    push("Tommy")
    expect(pop()).toBe("Tommy")
})

test("push x, push y, pop twice returns y then x", () => {

    push("Ghost")
    push("Tommy")
    expect(pop()).toBe("Tommy")
    expect(pop()).toBe("Ghost")
})

test("push x, push y, pop thrice throws an error", () => {

    push("Ghost")
    push("Tommy")
    pop()
    pop()
    expect(() => pop()).toThrow()
})

test("push x, push y, peek returns the value of y, size is 2", () => {

    push("Ghost")
    push("Tommy")
    expect(peek()).toBe("Tommy");
    expect(size()).toBe(2)
})

test("push x, y, z, clear stack, stack is empty", () => {

    push("Ghost");
    push("Tommy");
    push("Tasha");

    clear();
    expect(isEmpty()).toBe(true);
})

test("push x, y, z, clear stack, push a, pop returns a", () => {

    push("Ghost");
    push("Tommy");
    push("Tasha");

    clear();
    expect(isEmpty()).toBe(true);
})

test("push x, y, z, clear stack, push a, pop returns a", () => {

    push("Ghost");
    push("Tommy");
    push("Tasha");
    clear();

    push("Latisha");
    expect(pop()).toBe("Latisha")
})

test("push x, y, values returns x, y in an array", () => {

    push("Ghost");
    push("Tommy");
    expect(values()).toEqual(["Ghost", "Tommy"])
})

test("push x, y, z, clear stack, push a, b, values returns a, b in an array", () => {

    push("Ghost");
    push("Tommy");
    push("Tasha");
    clear();

    push("Latisha");
    push("Tariq")
    expect(values()).toEqual(["Latisha", "Tariq"])
})