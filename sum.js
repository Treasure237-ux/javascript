const readline = require('readline')

function add(a,b=10){
    return a + b;

}
sum = add(2, 5);

console.log(sum)
// asking for users input in node.js
const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

r1.question('enter two numbers? ', (num) => {
    console.log(`your sum is ${add(parseInt(num))}`);
    r1.close();
})