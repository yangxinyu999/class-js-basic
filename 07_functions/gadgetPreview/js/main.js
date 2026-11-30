// gadgetPreview
// console.log('gadgetPreview ready');
// ガジェットデータの配列と状態変数
const gadgetTitles = ['ワイヤレスイヤホン', 'スマートウォッチ', 'モバイルバッテリー'];
const gadgetPrices = ['12,800円', '24,500円', '4,980円'];
const gadgetDescs = [
    'ノイズキャンセリング機能を搭載し、最大24時間再生可能なコンパクトモデルです。',
    '毎日の歩数や睡眠を自動で記録し、通知も手元で確認できる軽量モデルです。',
    'スマートフォンを約3回フル充電できる大容量と急速充電に対応しています。'
];
let currentGadgetIndex = 0;
const gadgetBtns = document.querySelectorAll('.gadget-btn');
const openDetailBtn = document.getElementById('open-detail-btn')

const modalOverlay = document.getElementById('modal-overlay')

const closeIconBtn = document.getElementById('close-icon-btn')
const closeModalBtn = document.getElementById('close-modal-btn')
const gadgetTitle = document.getElementById('gadget-title')
const gadgetPrice = document.getElementById('gadget-price')

const modalGadgetTitle = document.getElementById('modal-gadget-title')
const modalGadgetDesc = document.getElementById('modal-gadget-desc')

const detailModal = document.getElementById('detail-modal')

const updateView = (index) => {
    for (let i = 0; i < gadgetBtns.length; i++) {
        gadgetBtns[i].classList.remove('is-active')

    }
    gadgetBtns[index].classList.add('is-active');
    gadgetTitle.textContent = gadgetTitles[index];
    gadgetPrice.textContent = gadgetPrices[index];
    modalGadgetTitle.textContent = gadgetTitles[index];
    modalGadgetDesc.textContent = gadgetDescs[index];
}

const closeModal = () => {
    detailModal.classList.remove('is-open');
}


updateView(currentGadgetIndex);


for (let i = 0; i < gadgetBtns.length; i++) {
    gadgetBtns[i].addEventListener('click', () => {
        updateView(i);
    })
    currentGadgetIndex = i;
}

openDetailBtn.addEventListener('click', () => {
    detailModal.classList.add('is-open');
})
modalOverlay.addEventListener('click', closeModal);
closeIconBtn.addEventListener('click', closeModal);
closeModalBtn.addEventListener('click', closeModal);
