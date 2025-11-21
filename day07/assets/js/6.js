let number = 17;
function isPrime(n){
    if(n < 2) return false;
    for(let i = 2; i * i <= n; i++) if(n % i === 0) return false;
    return true;
}
console.log(number + (isPrime(number) ? " is prime" : " is not prime"));

let testNumbers = [2,4,7,10,13,15,19,20];
for(let n of testNumbers) console.log(n + (isPrime(n) ? " is prime" : " is not prime"));
