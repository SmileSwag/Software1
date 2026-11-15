const side=parseInt(prompt("Enter a side on dice"));
function rollDice(side) {
    return Math.floor(Math.random() * side) + 1;
}

const rolls = [];
let currentRoll;

do {

    currentRoll = rollDice(side);
    rolls.push(currentRoll);
} while (currentRoll !== side);

document.getElementById("target").innerHTML="<ul><li>"+rolls.join("</li><li>")+"</li></ul>"