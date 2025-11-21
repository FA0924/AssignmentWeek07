let numbers = [64, 34, 25, 12, 22, 11, 90];
for(let i = 0; i < numbers.length - 1; i++){
    for(let j = 0; j < numbers.length - 1 - i; j++){
        if(numbers[j] > numbers[j + 1]){
            let temp = numbers[j];
            numbers[j] = numbers[j + 1];
            numbers[j + 1] = temp;
        }
    }
}
console.log(numbers);

let arr2 = [5, 2, 8, 1, 9, 3, 7];
for(let i = 0; i < arr2.length - 1; i++){
    for(let j = 0; j < arr2.length - 1 - i; j++){
        if(arr2[j] > arr2[j + 1]){
            let temp = arr2[j];
            arr2[j] = arr2[j + 1];
            arr2[j + 1] = temp;
        }
    }
}
console.log(arr2);

let arr3 = [5, 2, 8, 1];
for(let i = 0; i < arr3.length - 1; i++){
    for(let j = 0; j < arr3.length - 1 - i; j++){
        if(arr3[j] > arr3[j + 1]){
            let temp = arr3[j];
            arr3[j] = arr3[j + 1];
            arr3[j + 1] = temp;
        }
    }
}
console.log(arr3);
