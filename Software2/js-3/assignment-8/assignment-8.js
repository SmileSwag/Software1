function concat(list) {
    let result = "";
    for (let i = 0; i < list.length; i++) {
        result += list[i];
    }
    return result;
}

const ppl = ["Johnny", "DeeDee", "Joey", "Marky"];

const concatResult = concat(ppl);
document.getElementById("target").innerHTML = concatResult;