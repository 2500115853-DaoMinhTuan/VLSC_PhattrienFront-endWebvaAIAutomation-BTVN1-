function multiplyArray(arr, multiplier) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(arr[i] * multiplier);
    }
    return result;
}

// Ví dụ sử dụng
console.log(multiplyArray([1, 2, 3], 2)); // [2, 4, 6]
console.log(multiplyArray([4, 5, 6], 3)); // [12, 15, 18]
console.log(multiplyArray([-1, -2, -3], -1)); // [1, 2, 3]