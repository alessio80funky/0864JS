//データ型

//プリミティブ型（基本型）

//プリミティブ型の種類は３つです：

//String (文字列型) -> 入力するプログラムによく使われます

let text = "テキスト";//引用符で囲んでいるデータは文字列型のデータ型です

//Number (数値型)　-> 計算が必要なプログラムによく使われます

let number = 1234; //引用符で囲んでいない数字です

//Boolean (真偽値型)　-> 条件を判断するプログラムによく使われます

let bool1 = true;
let bool2 = false;

//参照型

//データの集まり

//配列型
//           0   1   2
let hako = ["a","b","c"];

console.log(hako);//[ 'a', 'b', 'c' ]
console.log(hako[0]);///配列のプロパティの指定

//オブジェクト型

let hako2 = {
    //キープロパティ name:
    name:"Alessio",
    job:"engineer"
}

console.log(hako2);//{ name: 'Alessio', job: 'engineer' }
console.log(hako2.name)//オブジェクトのプロパティの指定