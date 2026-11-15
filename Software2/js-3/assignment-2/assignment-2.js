const names=[]
const num = prompt("How many names do you want to enter?");
for (let i = 0; i < num; i++) {
    names[i] = prompt("Enter a name:");
}
names.sort();
document.getElementById("target").innerHTML = "<ol><li>" + names.join("</li><li>") + "</li></ol>";