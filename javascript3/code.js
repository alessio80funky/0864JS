//Javascriptのプログラム構造

//順次型
//記述順で処理する

/*

let a = 10;

  ↓　順番で処理していく

console.log(a);

*/

//選択型（条件分岐）
//条件に基づいてプログラムを判断する

/*
if もし(条件式　ー＞　求められる条件){
    console.log("hello");　ー＞もとめられた条件が合っていればこちらを出力します。
}else　その他{
    console.log("goodbye");　ー＞もとめられた条件は合わない場合はこちらをこちらを出力します。
}
*/

//if・else

let b = 1;

if(b === 0){
    console.log(" 0 が出ました");
}else{
    console.log(" 0 以外");
};

//else if  （条件をさらに付けくわえたいときに使います）

/*
if もし(条件式　ー＞　求められる条件){
    console.log("hello");　ー＞もとめられた条件が合っていればこちらを出力します。
}else if もしくはもし(条件式　ー＞　求められる条件){
    console.log("hello");　ー＞もとめられた条件が合っていればこちらを出力します。
}else　その他{
    console.log("goodbye");　ー＞もとめられた条件は合わない場合はこちらをこちらを出力します。
}
*/

let c = 2;

if(c === 0){
    console.log(" 0 が出ました");
}else if (c === 1){
    console.log("1 がでました");
}else{
    console.log(" 0  と 1 以外");
};


let score = 79;

if (score >= 90){
    console.log("A");
}else if(score >= 70){
    console.log("B");
}else if (score >= 60){
    console.log("C");
}else{
    console.log("D")
}


//演算子

//算術型演算子
//データを計算するために使う演算子

x = 10;

y = 20;

console.log(x * y);//200

//比較演算子
//データを比較するために使う演算子

x1 = 100;

y1 = 100;

console.log(x1 <= y1);//false


//論理演算子
//比較演算子とよく組み合わせて使う演算子です。データを判断するために使う演算子

z = true;

w = false;

//それぞれのデータがtrueならプログラムをtrueとして判断する
// && and そして・どちらも
console.log(z && w);//false

//どちらかtrueならプログラムをtrueとして判断する
// || or　もしくは・どちらか
console.log(z || w);//true

//否定演算子
console.log(!true);//false
console.log(!false);//true

//反復型（繰り返し処理）


let age = 5;
let isStudent = false;
let isSenior = false;
let price = 10000;
const TAX = 1.1;


if(isStudent && age <= 18 && age >= 6){
    console.log(price / 2 * TAX);
}else if (age < 6){
    console.log("全て無料");
}else if (isSenior && age >= 65 ){
    console.log(price * 0.4 * TAX);
}else if (!isStudent){
    console.log("学生じゃない(高校以下)")
}else if (!isSenior){
    console.log("シニアじゃない")
}else {
    console.log("それ以外")
};


