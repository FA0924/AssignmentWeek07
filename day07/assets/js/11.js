function fact(n){
    let r=1;
    for(let i=2;i<=n;i++) r*=i;
    return r;
}

console.log("Factorial of 5 is:", fact(5));
console.log("Factorial of 6 is:", fact(6));

let tests=[0,1,3,4,7,10];
for(let n of tests) console.log(n+"! =", fact(n));

let steps=[...Array(5)].map((_,i)=>i+1).join(" x ");
console.log("5! =", steps, "=", fact(5));
