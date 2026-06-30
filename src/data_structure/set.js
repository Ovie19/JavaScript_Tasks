function set() {
    let count = 0;
    let elements = [];

    function size() {
        return count;
    }

    function add(value) {
        if (!has(value))
            elements[count++] = value;
    }

    function remove(value) {
        let index = indexOf(value);

        if (index < 0)
            throw new Error("Element not found!!!");

        let removedElement = elements[--count];

        shiftValue(index)
            
        return removedElement;
    }

    function has(value) {
        return indexOf(value) >= 0;
    }

    function indexOf(value) {
        for (let index = 0; index < count; index++) {
            if (value == elements[index])
                return index;
        }

        return -1;
    }

    function shiftValue(shiftIndex) {
        for (let index = shiftIndex; index < count; index++) {
            elements[index] = elements[index + 1];
        }
    }

    function clear() {
        count = 0;
        elements = []
    }

    return {
        size,
        add,
        remove,
        clear, 
        has
    }
}

module.exports = set;