//ルール①

function $(){
    console.log("hello")
}

$();

function say_Hello(){
    console.log("hello")
}

say_Hello();


//NG

function  関数(){
    console.log("hi");
}

関数(); //バイト文字列


let  変数 = 1;

//=============================================================//

//ルール②

//関数・定数・変数の名前の先頭に数字が使えない

//NG

//const 123name = "Alessio";

//let 123name2 = "Mario";

//function 123Aisatstu(){
   // console.log("hi");
//}


//OK (数字はあと置きはOK)

const name123 = "Alessio";

let name2123 = "Mario";

function Aisatstu123(){
   console.log("hi");
}


//=============================================================//


//ルール③

//Javasctiptの重要な記述

//キャメルケース　ー＞関数・メソッド名・変数名によく使われます

let userName = "user" ;

//パスカルケース　ー＞　変数名・関数名（特殊な関数class関数）

function UserName(){
    console.log("Mario");
};

//スネークケース　ー＞　定数

const user_name = "user";

//ケバブケース　ー＞htmlのクラスによく使われます

<div class="user-name"></div>

//=============================================================//

//ルール④

//予約語は使えない

//function function() {
    //console.log("hi");
//}

//function();

//let let = 2;

//const const = 3;

