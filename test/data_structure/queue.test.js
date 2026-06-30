const { queue } = require("./../../src/data_structure/queue");
const { isEmpty, enqueue, dequeue, front, rear, size, clear } = queue();

beforeEach(() => {
    clear()
})

test("new queue is empty", () => {
    expect(isEmpty()).toBe(true);
})

test("enqueue X, queue is not empty", () => {
    enqueue("Ghost");
    expect(isEmpty()).toBe(false);
})

test("enqueue X, dequeue, queue is empty", () => {
    enqueue("Ghost");
    dequeue();
    expect(isEmpty()).toBe(true);
})

test("enqueue X, Y, dequeue, queue is not empty", () => {
    enqueue("Ghost");
    enqueue("Tommy");
    dequeue();
    expect(isEmpty()).toBe(false);
})

test("enqueue X, dequeue returns X", () => {
    enqueue("Ghost");
    expect(dequeue()).toBe("Ghost");
})

test("enqueue X, Y, dequeue twice returns X, Y", () => {
    enqueue("Ghost");
    enqueue("Tommy");
    expect(dequeue()).toBe("Ghost");
    expect(dequeue()).toBe("Tommy");
})

test("dequeue empty queue throws error", () => {
    expect(isEmpty()).toBe(true);
    expect(() => dequeue()).toThrow();
})

test("enqueue X, front returns X, size is 1", () => {
    enqueue("Ghost");
    expect(front()).toBe("Ghost");
    expect(size()).toBe(1);
})

test("front on empty queue throws error", () => {
    expect(() => front()).toThrow();
})

test("enqueue X, rear returns X, size is 1", () => {
    enqueue("Ghost");
    expect(rear()).toBe("Ghost");
    expect(size()).toBe(1);
})

test("enqueue X, Y, rear returns Y, size is 2", () => {
    enqueue("Ghost");
    enqueue("Tommy");
    expect(rear()).toBe("Tommy");
    expect(size()).toBe(2);
})

test("rear on empty queue throws error", () => {
    expect(() => rear()).toThrow();
})
