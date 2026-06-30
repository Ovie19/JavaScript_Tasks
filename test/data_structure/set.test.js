const { size, add, remove, clear, has } = require("./../../src/data_structure/set")();

beforeEach(() => {
    clear();
});

test("new set has 0 element", () => {
    expect(size()).toBe(0);
});

test("add X, set has 1 element", () => {
    add("Ghost");
    expect(size()).toBe(1);
});

test("add X, remove X, set has 0 element", () => {
    add("Ghost");
    remove("Ghost");
    expect(size()).toBe(0);
});

test("add X, add Y, remove X, set has 1 element", () => {
    add("Ghost");
    add("Tommy");
    remove("Ghost");
    expect(size()).toBe(1);
});

test("add X, add X, set has 1 element", () => {
    add("Ghost");
    add("Ghost");
    expect(size()).toBe(1)
});

test("remove X, when X is not in stack throws Error", () => {
    expect(() => remove("Ghost")).toThrow();    
});

test("add X, has X returns true", () => {
    add("Ghost");
    expect(has("Ghost")).toBe(true);
});

test("add X, Y, remove X, has X returns false", () => {
    add("Ghost");
    add("Tommy");
    remove("Ghost");
    expect(has("Ghost")).toBe(false);
})

test("add X, Y, remove Y, has Y returns false", () => {
    add("Ghost");
    add("Tommy");
    remove("Tommy");
    expect(has("Tommy")).toBe(false);
})