const numbers=[]
let num= prompt("Enter a number");
while (true) {
    if(numbers.includes(num)){alert("the number has already been given");break}
    numbers.push(num)
    num=(prompt("Enter a number"));
}
numbers.sort((a, b) => a - b);
console.log(numbers)
