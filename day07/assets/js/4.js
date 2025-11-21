let numbers = [5, 12, 8, 130, 44, 25, 99, 3];
let largest = numbers[0];
for(let i = 1; i < numbers.length; i++){
    if(numbers[i] > largest){
        largest = numbers[i];
    }
}

console.log(`The largest number is: ${largest}`);