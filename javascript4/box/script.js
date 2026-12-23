const count = document.querySelector("#count");
const genBtn = document.querySelector("#generate");
const reset = document.querySelector("#reset");
const res = document.querySelector("#res");

genBtn.addEventListener("click", function(){

    res.innerHTML = "";

    for(let i = 1; i <= count.value; i++){
        res.innerHTML += `<div class="box">${i}</div>`;
    }
});

reset.addEventListener("click", function(){
     res.innerHTML = "";
})


    