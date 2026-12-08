// 08_DOMトラバーサルとイベント委譲
console.log('practice01 ready');
const memoBtn = document.querySelectorAll('.memo-btn');
for (let i = 0; i < memoBtn.length; i++) {
    memoBtn[i].addEventListener('click', () => {
        const memoCard = memoBtn[i].parentElement;
        memoCard.classList.toggle('is-active');
        const memoTexe = memoBtn[i].nextElementSibling;
        memoTexe.classList.toggle('is-visible');
    })

}


const faqIcon = document.querySelectorAll('.faq-icon');
for (let i = 0; i < faqIcon.length; i++) {
    faqIcon[i].addEventListener('click', () => {
        const faqItem = faqIcon[i].closest('.faq-item');
        const faqAnswer = faqIcon[i].nextElementSibling;
        faqItem.classList.toggle('is-open');

    })

}
