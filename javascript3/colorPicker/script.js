const text = document.querySelector("#colorText");
const color = document.querySelector("#colorPicker");

function haikeiIro(){
    ///プロパティで背景の色を指定して変更します
    document.body.style.backgroundColor = color.value;
                                        //色自体はカラーピッカーのインプットから取得します
    if(color.value === "#ffffff"){    ///テンプレート文字列
        text.textContent = `カラーコード：${color.value} 白`
    }else if (color.value === "#000000"){
        text.textContent = `カラーコード：${color.value} 黒`
    }else{
        text.textContent = `カラーコード：${color.value}`
    }
}                                    

color.addEventListener("input" , haikeiIro)
//カラーピッカーのインプットを認識ができるようにしてから関数を発動する
