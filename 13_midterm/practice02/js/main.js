// 13_中間総合演習（後半）
console.log('practice02 ready');

// ==================================================
// 【課題6】今日のランチ抽選（単元6：Mathオブジェクト）
// ==================================================
const lunchMenus = ['カレーライス', '醤油ラーメン', 'ハンバーグ定食', 'サーモン丼', 'パスタ'];
const lunchResult = document.querySelector('#lunch-result');
let lastNum = -1;
const lunchBtn = document.getElementById('lunch-btn');
lunchBtn.addEventListener('click', () => {
    let randomNum = Math.floor(Math.random() *
        lunchMenus.length);
    while (lastNum === randomNum) {
        randomNum = Math.floor(Math.random() *
            lunchMenus.length);
    }
    lunchResult.textContent = lunchMenus[randomNum];
    lastNum = randomNum;
})

// ==================================================
// 【課題7】連続重複なしのテーマカラー切替（単元6：while文）
// ==================================================
const themeClasses = ['theme-blue', 'theme-green', 'theme-pink', 'theme-dark'];
const themeLabels = ['オーシャンブルー', 'フォレストグリーン', 'サクラピンク', 'ナイトダーク'];
const themeName = document.getElementById('theme-name');
const themeBox = document.getElementById('theme-box');
const themeBtn = document.getElementById('theme-btn');
let themeNum = -1;
themeBtn.addEventListener('click', () => {
    for (let i = 0; i < themeClasses.length; i++) {
        themeBox.classList.remove(themeClasses[i])
    };

    let randomNum = Math.floor(Math.random() *
        themeClasses.length);

    while (themeNum === randomNum) {
        randomNum = Math.floor(Math.random() *
            themeClasses.length);
    }
    themeBox.classList.add(themeClasses[randomNum]);
    themeName.textContent = `現在のテーマ：${themeLabels[randomNum]}`;
    themeNum = randomNum;

})


// ==================================================
// 【課題8】二度と当たらない景品ガチャ（単元6：splice）
// ==================================================

const prizes = [
    '特賞：ワイヤレスヘッドホン',
    '1等：ギフト券 3,000円分',
    '2等：オリジナルマグカップ',
    '3等：ロゴステッカー'
];
const gachaResule = document.getElementById('gacha-result');
const gachaRemaining = document.getElementById('gacha-remaining');
const gachaBtn = document.getElementById('gacha-btn');
gachaBtn.addEventListener('click', () => {

    let randomNum = Math.floor(Math.random() *
        prizes.length);
    gachaResule.textContent = prizes[randomNum];
    prizes.splice(randomNum, 1);
    gachaRemaining.textContent = `残りの景品：個${prizes.length}個`;
    if (prizes.length === 0) {
        gachaBtn.disabled = true;
        gachaRemaining.textContent = '（すべての景品が終了しました）';
    }
})
// ==================================================
// 【課題9】セール割引シミュレーター（単元7：引数とreturn）
// ==================================================
const discountResult = document.getElementById('discount-result');
const itemABtn = document.getElementById('item-a-btn');
const itemBBtn = document.getElementById('item-b-btn');

// const calcTotalA = (index) => {
//     let total = Math.floor(index - index * 0.2);
//     return total;
// }

// const calcTotalB = (index) => {
//     let total = Math.floor(index - index * 0.3);
//     return total;
// }

const calcTotal = (price, discount) => {
    let total = Math.floor(price - price * discount);
    return total;
}
itemABtn.addEventListener('click', () => {
    discountResult.textContent = `割引後価格：${calcTotal(10000, 0.2)}円`
})

itemBBtn.addEventListener('click', () => {
    discountResult.textContent = `割引後価格：${calcTotal(15000, 0.3)}円`
})
// ==================================================
// 【課題10】映画チケット料金シミュレーター（単元7：総合）
// ==================================================
const eigaPrice = [1800, 1500, 1000];
const ticketTypeBtns = document.querySelectorAll('.ticket-type-btn');

const lateShowBtn = document.querySelector('#late-show-btn');

const ticketTotal = document.querySelector('#ticket-total');



const ticketMinus = document.querySelector('#ticket-minus')
const ticketPlus = document.querySelector('#ticket-plus')
const ticketCount = document.querySelector('#ticket-count')
let ticketCountNum = 1;

ticketTypeBtns[0].classList.add('is-active');
let totalResult = eigaPrice[0];


const calceiga = (price) => {
    let total = price - price * 0.2;
    return total;
}
const updateTotal = () => {
    if (lateShowBtn.classList.contains('is-on')) {
        ticketTotal.textContent = `合計：${calceiga(totalResult) * ticketCountNum}円`
    } else {
        ticketTotal.textContent = `合計：${totalResult * ticketCountNum}円`
    }
}

for (let i = 0; i < ticketTypeBtns.length; i++) {
    ticketTypeBtns[i].addEventListener('click', () => {
        for (let j = 0; j < ticketTypeBtns.length; j++) {
            ticketTypeBtns[j].classList.remove('is-active');

        }
        ticketTypeBtns[i].classList.add('is-active');

        totalResult = eigaPrice[i];
        updateTotal();
    })

}
lateShowBtn.addEventListener('click', () => {
    lateShowBtn.classList.toggle('is-on');
    updateTotal();
})



ticketMinus.addEventListener('click', () => {
    if (ticketCountNum > 1) {
        ticketCountNum--;
        ticketCount.textContent = `${ticketCountNum}`
    }
    updateTotal();
})

ticketPlus.addEventListener('click', () => {
    if (ticketCountNum >= 1) {
        ticketCountNum++;
        ticketCount.textContent = `${ticketCountNum}`
    }
    updateTotal();
})
// let selectedPrice = eigaPrice[0];

// ticketTypeBtns[0].classList.add('is-active')
// for (let i = 0; i < ticketTypeBtns.length; i++) {
//     ticketTypeBtns[i].addEventListener('click', () => {
//         for (let j = 0; j < ticketTypeBtns.length; j++) {
//             ticketTypeBtns[j].classList.remove('is-active')

//         }

//         selectedPrice = eigaPrice[i];
//         ticketTotal.textContent = `合計：${eigaPrice[i]}円`
//         ticketTypeBtns[i].classList.add('is-active')
//     })

// }

// lateShowBtn.addEventListener('click', () => {
//     lateShowBtn.classList.toggle('is-on');
//     if (lateShowBtn.classList.contains('is-on')) {
//         ticketTotal.textContent = `合計：${calceiga(selectedPrice)}円`

//     } else {
//         ticketTotal.textContent = `合計：${selectedPrice}円`

//     }
// })
