function stack() {
    count = 0

    elements = []

    function isEmpty() {
        return count == 0;
    }

    function push(value) {
        elements[count++] = value;
    }

    function pop() {
        if (isEmpty())
            throw new Error("No elements in the stack");

        return elements[--count];
    }

    function peek() {
        return elements[count - 1];
    }

    function size() {
        return count;
    }

    function clear() {
        count = 0;
        elements = []
    }

    function values() {
        return [...elements]
    }

    return {
        isEmpty,
        push,
        pop,
        peek,
        size,
        clear,
        values
    }
}

module.exports = stack;