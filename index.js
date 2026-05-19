//console.log("hello world");

var x = 3;
const y = 3.142;
var name = {firstName:"John", lastName:"Doe"} 

console.log(`Hello your name is ${name.firstName} ${name.lastName}`);

console.log(x + " , "+ y)

var array = ["boy", "tobi", 23, "pack"]
var array2 = ["bay", "toby", 33, "ear"]

console.log(array.concat(array2))
console.log(array.indexOf("boy"))
console.log(array.join(array2))
console.log(array.valueOf("pack"))

function increase(x){
   x <= 0 ? console.log("value is already less than or equal to zero"): console.log(--x) ;
}

console.log(increase(4))

var name = " treaesure"
console.log(name.charCodeAt("s"))