//関数
//データ処理機

function Hello(){
    console.log("Hello, World!");//処理の内容
}

Hello();//関数の再宣言（これがないと関数が動かないです）

// function ->  関数の宣言
// Hello ->  関数名
// () ->  パラメータ
// { } -> 処理をまとめる場所です

//アロー関数
const Hello2 = () => {
    console.log("Hello,World!")
}

Hello2();

//=====================================================================================//

//変数・定数

let color = "red"; //データの入れ替え可能な箱です（データが変わる可能性高いときに使います）

//let color ->  変数 ->  変数はletで宣言する 

const color2 = "blue"; //データの入れ替え不可能な箱です（固定データを取り扱いたいときに使います）

//const color2 -> 　定数　-> 定数はconstで宣言する　

let price = 1000;
const TAX = 1.1;

console.log(price * TAX);//1100  「*」-> 掛け算を表す演算子です