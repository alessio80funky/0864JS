const nameInput = document.getElementById("input");
const btn = document.getElementById("button");
const res = document.getElementById("result");

const aisatsu = "こんにちは！";
let name = "[ユーザー名]";

res.textContent = aisatsu + name + "さん";

btn.addEventListener("click", function(){
    name = nameInput.value;
    res.textContent = aisatsu + name + "さん"
});