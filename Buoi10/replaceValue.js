function replaceValue(arr, oldValue, newValue) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === oldValue) {
            arr[i] = newValue;
        }
    }
    return arr;
}

// Ví dụ sử dụng
console.log(replaceValue([1, 2, 3, 4, 5], 3, 10)); // [1, 2, 10, 4, 5]
console.log(replaceValue(["a", "b", "c"], "b", "x")); // ["a", "x", "c"]
console.log(replaceValue([10, 20, 30], 40, 50)); // [10, 20, 30]