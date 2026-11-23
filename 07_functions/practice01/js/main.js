// // 07_関数の定義と活用
// console.log('practice01 ready');
// const showWelcome = function (showWelcome) {
//     console.log('いらっしゃいませ。');
//     console.log('本日のセール品をご覧ください。');
// }
// showWelcome();
// const calcAge = (birthYeah) => {
//     return 2026 - birthYeah;
// }

// const { createContext } = require("react");

// console.log(calcAge(1997));

// const printLog = () => {

//     console.log(`-- システムチェック開始 ---`);
//     console.log(`異常はありませんでした。`);

// }
// printLog();
// printLog();

// const cartDisplay = document.querySelector('#cart-display');

// const addCartBtn = document.querySelector('#add-cart-btn');

// const clearCartBtn = document.querySelector('#clear-cart-btn');

// let cartNum = 0;
// cartDisplay.textContent = `カートに商品はありません（${cartNum}点）`;

// const addCart = () => {
//     cartDisplay.textContent = `現在カートに ${cartNum}点 の商品が入っています`;
//     cartDisplay.classList.add('has-item');
// };
// addCartBtn.addEventListener('click', () => {
//     cartNum++;
//     addCart();
// })

// clearCartBtn.addEventListener('click', () => {
//     cartNum = 0;
//     cartDisplay.textContent = `カートに商品はありません（${cartNum}点）`;
// })
// const orderDrink = (drink, size = 'M') => {
//     console.log(`注文：${drink}（${size}サイズ）`);
// }
// orderDrink('アイスコーヒー', ' L');
// orderDrink('オレンジジュース');
// orderDrink(87);

// // const successBtn = document.querySelector('#success-btn');
// // const warningBtn = document.querySelector('#warning-btn');
// // const errorBtn = document.querySelector('#error-btn');
// // const alertBanner = document.querySelector('#alert-banner');
// // const actionBtn = document.querySelectorAll('.ction-btn')

// // const removeClass = () => {
// //     alertBanner.classList.remove('is-success', 'is-warning', 'is-error');
// // }
// // const addClass = (className) => {
// //     removeClass();
// //     alertBanner.classList.add(className);
// // }
// // successBtn.addEventListener('click', () => {
// //     addClass('is-success');

// // })
// // warningBtn.addEventListener('click', () => {
// //     addClass('is-warning');
// // })
// // errorBtn.addEventListener('click', () => {
// //     addClass('is-error');
// // })
// const alertBanner = document.querySelector('#alert-banner');
// const actionBtn = document.querySelectorAll('.success-action-btn');

// const messageList = ['データの保存が完了しました', 'ストレージの残り容量が少なくなっています。', '通信エラーが発生しました。再試行してください。'];

// const btnName = ['is-success', 'is-warning', 'is-error'];

// const showMessage = (addClass, message) => {
//     for (let i = 0; i < btnName.length; i++) {
//         alertBanner.classList.remove(btnName[i]);
//     }
//     alertBanner.textContent = message;
//     alertBanner.classList.add(addClass);

// }

// for (let i = 0; i < actionBtn.length; i++) {
//     actionBtn[i].addEventListener('click', () => {
//         showMessage(btnName[i], messageList[i]);
//     })

// };

// const calcTaxPrice = (price) => {
//     const total = price + price * 0.1;
//     return total;
// }
// const coffeeTotal = calcTaxPrice(500);
// console.log(coffeeTotal);



// const coffeeBtn = document.querySelector('#coffee-btn');
// const lunchBtn = document.querySelector('#lunch-btn');
// const priceResult = document.querySelector('#price-result');

// coffeeBtn.addEventListener('click', () => {
//     priceResult.textContent = `ブレンドコーヒー：税込 ${coffeeTotal}円`
// })
// lunchBtn.addEventListener('click', () => {
//     priceResult.textContent = `ランチセット：税込 ${calcTaxPrice(1200)}円`
// })

function showWelcome(params) {
    console.log('いらっしゃいませ')
}
showWelcome();
const greet = (message) => {
    console.log(message);
}

greet('こんにちは');

const printLog = () => {
    console.log('-- システムチェック開始 ---');
    console.log('異常はありませんでした。')

}
printLog();
printLog();

const cartDisplay = document.querySelector('#cart-display');

const addCartBtn = document.querySelector('#add-cart-btn');
const clearCartBtn = document.querySelector('#clear-cart-btn');
let cartNum = 0;

const clearCart = () => {
    cartNum = 0;
    cartDisplay.classList.remove('has-item');
    cartDisplay.textContent = `カートに商品はありません（${cartNum}点）`;
}
clearCart();
clearCartBtn.addEventListener('click', clearCart);
addCartBtn.addEventListener('click', () => {
    cartNum++;
    cartDisplay.textContent = `現在カートに${cartNum}点 の商品が入っています`;
    cartDisplay.classList.add('has-item');
}

)
const orderDrink = (drink, size = 'M') => {
    console.log(`注文：${drink}（${size}サイズ`);
}
orderDrink('アイスコーヒー', 'L');
orderDrink('オレンジジュース');


const alertBanner = document.querySelector('#alert-banner');
const actionBtns = document.querySelectorAll('.success-action-btn');

const messageList = ['データの保存が完了しました', 'ストレージの残り容量が少なくなっています。', '通信エラーが発生しました。再試行してください。'];

const btnName = ['is-success', 'is-warning', 'is-error'];
const update = (index) => {
    for (let i = 0; i < actionBtns.length; i++) {
        alertBanner.classList.remove(btnName[i]);
        actionBtns[i].style.backgroundColor = '#4299e1';
    }

    alertBanner.textContent = messageList[index];
    alertBanner.classList.add(btnName[index]);
    actionBtns[index].style.backgroundColor = '#05b230';

};
for (let i = 0; i < actionBtns.length; i++) {
    actionBtns[i].addEventListener('click', () => {
        update(i);
    })

}



const priceResult = document.querySelector('#price-result');

const coffeeBtn = document.querySelector('#coffee-btn');
const lunchBtn = document.querySelector('#lunch-btn');

const calcTaxPrice = (dlink, index) => {
    const total = index + index * 0.1;
    priceResult.textContent = `${dlink}：税込 ${total}円`
    return total;
}
coffeeBtn.addEventListener('click', () => {
    calcTaxPrice('ブレンドコーヒー', 500);
})
lunchBtn.addEventListener('click', () => {
    calcTaxPrice('ランチセット', 1200);
})
