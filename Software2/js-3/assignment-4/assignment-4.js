const numbers=[]
let num= parseFloat(prompt("Enter a number"));
while (num !=0) {
    numbers.push(num)
    num=parseFloat(prompt("Enter a number"));
}
numbers.sort((a, b) => b - a);
console.log(numbers)

