function findIndex(arr, value) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === value) {
            return i; // Trả về chỉ số của phần tử nếu tìm thấy
        }
    }
    return -1; // Trả về -1 nếu không tìm thấy phần tử
}

// Ví dụ sử dụng
console.log(findIndex([1, 2, 3, 4, 5], 3)); // 2
console.log(findIndex(["a", "b", "c"], "b")); // 1
console.log(findIndex([10, 20, 30], 40)); // -1