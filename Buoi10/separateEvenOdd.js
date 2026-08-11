function separateEvenOdd(arr) {
    const evenNumbers = [];
    const oddNumbers = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            evenNumbers.push(arr[i]);
        } else {
            oddNumbers.push(arr[i]);
        }
    }
    
    return { even: evenNumbers, odd: oddNumbers };
}

// Ví dụ sử dụng
console.log(separateEvenOdd([1, 2, 3, 4, 5, 6])); // { even: [2, 4, 6], odd: [1, 3, 5] }
console.log(separateEvenOdd([10, 15, 20, 25])); // { even: [10, 20], odd: [15, 25] }
console.log(separateEvenOdd([1, 3, 5])); // { even: [], odd: [1, 3, 5] }