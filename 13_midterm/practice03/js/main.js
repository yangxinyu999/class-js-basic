// 13_中間総合演習（チャレンジ問題）
console.log('practice03 ready');

// ==================================================
// 【チャレンジ1】パスワード登録チェック（早期リターン）
// ==================================================
const pwMain = document.querySelector('#pw-main')
const pwConfirm = document.querySelector('#pw-confirm')
const pwMessage = document.querySelector('#pw-message')
const pwCheckBtn = document.querySelector('#pw-check-btn')
const pwSubmitBtn = document.querySelector('#pw-submit-btn')

pwCheckBtn.addEventListener('click', () => {
    if (pwMain.value === '' || pwConfirm.value === '') {
        pwMessage.classList.add('is-error')
        pwMessage.textContent = `両方のパスワードを入力してください`
    } else if (pwMain.value.length < 8) {
        pwMessage.classList.add('is-error')
        pwMessage.textContent = `8文字以上で入力してください`
    } else if (pwMain.value !== pwConfirm.value) {
        pwMessage.classList.add('is-error')
        pwMessage.textContent = `確認用パスワードが一致しません`
    } else {
        pwMessage.classList.add('is-ok')
        pwMessage.textContent = `確認しました`
        pwSubmitBtn.disabled = false;
    }
})

pwSubmitBtn.addEventListener('click', () => {
    pwMessage.classList.add('is-ok')
    pwMessage.textContent = `登録しました`
})
// ==================================================
// 【チャレンジ2】ループ循環スライドショー
// ==================================================
const slideImages = [
    'https://picsum.photos/id/1015/600/280',
    'https://picsum.photos/id/1018/600/280',
    'https://picsum.photos/id/1036/600/280',
    'https://picsum.photos/id/1043/600/280'
];

const slideTitles = [
    '1枚目：静寂のフィヨルド',
    '2枚目：ハイランドの山並み',
    '3枚目：白銀の雪原',
    '4枚目：夕暮れのアルプス'
];

const dotBtn = document.querySelectorAll('.dot-btn')
const prevSlideBtn = document.getElementById('prev-slide-btn')
const nextSlideBtn = document.getElementById('next-slide-btn')
const slideImage = document.getElementById('slide-image')
const slideCaption = document.getElementById('slide-caption')
let slideNum = 0;
dotBtn[0].classList.add('is-active');
for (let i = 0; i < dotBtn.length; i++) {
    dotBtn[i].addEventListener('click', () => {
        for (let j = 0; j < dotBtn.length; j++) {
            dotBtn[j].classList.remove('is-active')

        }
        slideImage.setAttribute('src', slideImages[i]);
        slideCaption.textContent = slideTitles[i];
        dotBtn[i].classList.add('is-active');
        slideNum = i;
    })

}

nextSlideBtn.addEventListener('click', () => {


    for (let j = 0; j < dotBtn.length; j++) {
        dotBtn[j].classList.remove('is-active')

    }
    if (slideNum < slideImages.length - 1) {
        slideNum++;
        slideImage.setAttribute('src', slideImages[slideNum]);
        slideCaption.textContent = slideTitles[slideNum];
        dotBtn[slideNum].classList.add('is-active');
    } else {
        slideNum = 0;
        slideImage.setAttribute('src', slideImages[slideNum]);
        slideCaption.textContent = slideTitles[slideNum];
        dotBtn[slideNum].classList.add('is-active');
    }
})

// ==================================================
// 【チャレンジ3】ビンゴ番号抽選機（1〜15・履歴＆リセット付き）
// ==================================================


// ==================================================
// 【チャレンジ4】3連おみくじガチャ（連続重複防止＆特賞判定）
// ==================================================


// ==================================================
// 【チャレンジ5】カスタムツアー見積もり＆予約確認モーダル（発展総合）
// ==================================================
