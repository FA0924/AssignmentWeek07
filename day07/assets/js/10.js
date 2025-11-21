let s=0;
for(let i=1;i<=100;i++)if(i%2===0)s+=i;
console.log('Sum of all even numbers from 1 to 100: '+s);
console.log('---Alternative way---');
let s2=0;
for(let i=2;i<=100;i+=2)s2+=i;
console.log('Sum of all even numbers from 1 to 100: '+s2);
console.log('---Step by step (first 20)---');
let ss=0,c=0;
for(let i=2;i<=100&&c<20;i+=2){ss+=i;c++;console.log('Adding '+i+', current sum: '+ss);}
