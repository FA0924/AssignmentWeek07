let s = "hello";
let r = s.split('').reverse().join('');
console.log("Original string:", s);
console.log("Reversed string:", r);

s = "javascript";
r = s.split('').reverse().join('');
console.log("Original string:", s);
console.log("Reversed string:", r);

let arr = ["world","12345","ahmad"];
for (let str of arr) {
    console.log(str + " reversed is " + str.split('').reverse().join(''));
}
