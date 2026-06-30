let count = 0;

let elements = [];

function queue() {

    function isEmpty() {
        return count == 0;
    }

    function enqueue(value) {
        elements[count++] = value;
    }

    function dequeue() {
        if (isEmpty()) throw new Error("No elements in the queue");

        const removedValue =  elements[0];
        count--;
        shiftValue();
        return removedValue;
    }

    function front() {
        if (isEmpty()) throw new Error("No elements in the queue");        
        return elements[0];
    }

    function rear() {
        if (isEmpty()) throw new Error("No elements in the queue");
        return elements[count - 1];
    }

    function size() {
        return count;
    }

    function clear() {
        count = 0;
    }

    function shiftValue() {
        for (let index = 0; index < count; index++) {
            elements[index] = elements[index + 1];
        }
    }

    return {
        isEmpty,
        enqueue,
        dequeue,
        front,
        rear,
        size,
        clear
    }
}

module.exports = { queue };