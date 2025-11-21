function countVowels(s){
    s = s.toLowerCase();
    let c = 0;
    for (let ch of s) if ('aeiou'.includes(ch)) c++;
    return c;
}

let texts = [
    "hello world",
    "JavaScript Programming",
    "aeiou",
    "programming",
    "xyz"
];

for (let t of texts) console.log(`"${t}" has ${countVowels(t)} vowels`);
