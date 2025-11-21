let n = 12345, s = 0, t = n;
while (t) { s += t % 10; t = Math.floor(t / 10); }
console.log(n, s);

let n2 = 9876;
console.log(n2, String(n2).split('').reduce((a, b) => a + +b, 0));

[123, 555, 1000, 9999].forEach(n => {
    let s = 0, t = n;
    while (t) { s += t % 10; t = Math.floor(t / 10); }
    console.log(n, s);
});

