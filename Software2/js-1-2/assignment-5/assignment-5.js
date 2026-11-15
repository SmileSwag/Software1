const year = prompt("Enter a year")
const isyear = parseInt(year)

if ((isyear % 4 === 0 && isyear % 100 !== 0) || isyear % 400 === 0) {
    answer = `${isyear} is a leap year.`;
} else {
    answer = `${isyear} is not a leap year.`;
}

document.querySelector("#target").innerHTML = `${answer}`;