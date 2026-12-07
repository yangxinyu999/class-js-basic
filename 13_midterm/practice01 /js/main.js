// 13_中間総合演習（前半）
console.log('practice01 ready');

// ==================================================
// 【課題1】いいねボタンとカウント表示（単元1・2・3）
// ==================================================
const likeStatus = document.getElementById('like-status')
const likeBtn = document.getElementById('like-btn')

likeBtn.addEventListener('click', () => {
    const isLiked = likeBtn.classList.toggle('is-liked')
    likeStatus.textContent = `現在のいいね数:${isLiked ? 1 : 0}件`
})
// ==================================================
// 【課題2】ポイントに応じた会員ランク判定（単元4：if文）
// ==================================================
let pointIndex = 0;
const addPointBtn = document.getElementById('add-point-btn')
const resetPointBtn = document.getElementById('reset-point-btn')

const pointDisplay = document.getElementById('point-display')

const rankBadge = document.getElementById('rank-badge')
// is - silver.is - gold



addPointBtn.addEventListener('click', () => {
    pointIndex += 15;
    pointDisplay.textContent = `現在のポイント：${pointIndex}pt`
    if (pointIndex >= 60) {
        rankBadge.classList.add('is-gold');
        rankBadge.textContent = 'ゴールド会員'
    } else if (pointIndex >= 30) {


        rankBadge.classList.add('is-silver');
        rankBadge.textContent = 'シルバー会員'
    }
})

resetPointBtn.addEventListener('click', () => {
    pointIndex = 0;
    pointDisplay.textContent = `現在のポイント：${pointIndex}pt`;
    rankBadge.classList.remove('is-gold', 'is-silver');
    rankBadge.textContent = 'ブロンズ会員';
})

// ==================================================
// 【課題3】パスワードの表示・非表示切替（単元4：属性操作）
// ==================================================
const togglePwBtn = document.getElementById('toggle-pw-btn')
const passwordInput = document.getElementById('password-input')
togglePwBtn.addEventListener('click', () => {
    if (passwordInput.type === 'password') {
        passwordInput.setAttribute('type', 'text');
        togglePwBtn.textContent = '隠す'
    } else {
        passwordInput.setAttribute('type', 'password');
        togglePwBtn.textContent = '表示する'
    }
})

// ==================================================
// 【課題4】持ち物リストの追加・表示（単元5：配列とfor文）
// ==================================================

const itemList = document.querySelector('#item-list');
const itemInput = document.getElementById('item-input');
const addItemBtn = document.getElementById('add-item-btn');

const items = [];

addItemBtn.addEventListener('click', () => {

    if (itemInput.value !== '') {

        items.push(itemInput.value);

        itemInput.value = '';

        let itemListHTML = '';

        for (let i = 0; i < items.length; i++) {
            itemListHTML += `<li>${items[i]}</li>`;
        }
        itemList.innerHTML = itemListHTML;

    }

});


// ==================================================
// 【課題5】サイズ選択の排他制御（単元5：querySelectorAll）
// ==================================================
const sizeBtn = document.querySelectorAll('.size-btn');
const sizeResult = document.getElementById('size-result');
for (let i = 0; i < sizeBtn.length; i++) {
    sizeBtn[i].addEventListener('click', () => {
        for (let j = 0; j < sizeBtn.length; j++) {
            sizeBtn[j].classList.remove('is-active')

        }
        sizeBtn[i].classList.add('is-active');
        sizeResult.textContent = `選択中のサイズ：${sizeBtn[i].innerHTML}`
    })

}
