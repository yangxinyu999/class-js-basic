// const modalCcontainer = document.querySelector('#modal-container');


// const openModalBtn = document.querySelector('#open-modal-btn');



// const modalOverlay = document.querySelector('#modal-overlay');
// const closeIconBtn = document.querySelector('#close-icon-btn');
// const agreeCloseBtn = document.querySelector('#agree-close-btn');

// const removeClass = () => {
//     modalCcontainer.classList.remove('is-open')
// }


// const addClass = () => {
//     modalCcontainer.classList.add('is-open');

// }

// openModalBtn.addEventListener('click', addClass);


// modalOverlay.addEventListener('click', removeClass);
// closeIconBtn.addEventListener('click', removeClass);
// agreeCloseBtn.addEventListener('click', removeClass);




// // スポットデータの配列（4件）
// const spotImages = [
//     'https://picsum.photos/id/1015/600/340',
//     'https://picsum.photos/id/1018/600/340',
//     'https://picsum.photos/id/1036/600/340',
//     'https://picsum.photos/id/1043/600/340'
// ];

// const spotTitles = [
//     '1. 北欧のフィヨルド渓谷',
//     '2. ハイランドの深い霧と山並み',
//     '3. 白銀に輝く氷河と雪原',
//     '4. 夕暮れに染まるアルプスの森'
// ];

// const spotDescs = [
//     '氷河が削り出した雄大な断崖絶壁と、鏡のように静かな水面が広がる絶景スポットです。',
//     '幻想的な霧が立ち込める山岳地帯で、手つかずの豊かな自然を満喫できます。',
//     '見渡す限りの純白の世界が広がり、澄み切った空気と静寂を体験できます。',
//     '美しい針葉樹林と切り立つ山々が夕陽に照らされる、ハイキングに人気のエリアです。'
// ];

// // 現在表示中のインデックス番号を記録する変数
// let currentIndex = 0;

// const spotBtn = document.querySelectorAll('.spot-btn');

// const randSpotBtn = document.querySelector('#random-spot-btn');

// const spotImage = document.querySelector('#spot-image');
// const spotTitle = document.querySelector('#spot-title');
// const spotDesc = document.querySelector('#spot-desc');

// const dateView = (Num) => {
//     spotBtn[Num].classList.add('is-active');
//     spotImage.setAttribute('src', spotImages[Num]);
//     spotTitle.textContent = spotTitles[Num];
//     spotDesc.textContent = spotDescs[Num];
// }

// const removeClasss = () => {
//     for (let i = 0; i < spotBtn.length; i++) {
//         spotBtn[i].classList.remove('is-active');
//     }
// }

// window.addEventListener('load', () => {
//     dateView(0);
// })


// randSpotBtn.addEventListener('click', () => {
//     let randomNum = Math.floor(Math.random() * spotBtn.length);
//     removeClasss();
//     while (currentIndex === randomNum) {
//         randomNum = Math.floor(Math.random() * spotBtn.length);
//     }
//     dateView(randomNum);
//     currentIndex = randomNum;

// })

// for (let i = 0; i < spotBtn.length; i++) {

//     spotBtn[i].addEventListener('click', () => {
//         removeClasss();

//         dateView(i);
//         currentIndex = i;
//     })
// }




// 2回目
const modalContainer = document.querySelector('#modal-container')
const openModalBtn = document.querySelector('#open-modal-btn')
const actionBtn = document.querySelector('#agree-close-btn')
const closeIconBtn = document.querySelector('#close-icon-btn')
const modalOverlay = document.querySelector('#modal-overlay')
const closeModal = () => {
    modalContainer.classList.remove('is-open');
}
openModalBtn.addEventListener('click', () => {
    modalContainer.classList.add('is-open');
})
actionBtn.addEventListener('click', closeModal);
closeIconBtn.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);


// スポットデータの配列（4件）
const spotImages = [
    'https://picsum.photos/id/1015/600/340',
    'https://picsum.photos/id/1018/600/340',
    'https://picsum.photos/id/1036/600/340',
    'https://picsum.photos/id/1043/600/340'
];

const spotTitles = [
    '1. 北欧のフィヨルド渓谷',
    '2. ハイランドの深い霧と山並み',
    '3. 白銀に輝く氷河と雪原',
    '4. 夕暮れに染まるアルプスの森'
];

const spotDescs = [
    '氷河が削り出した雄大な断崖絶壁と、鏡のように静かな水面が広がる絶景スポットです。',
    '幻想的な霧が立ち込める山岳地帯で、手つかずの豊かな自然を満喫できます。',
    '見渡す限りの純白の世界が広がり、澄み切った空気と静寂を体験できます。',
    '美しい針葉樹林と切り立つ山々が夕陽に照らされる、ハイキングに人気のエリアです。'
];

const spotImage = document.querySelector('#spot-image')
const spotTitle = document.querySelector('#spot-title')
const spotDesc = document.querySelector('#spot-desc')

const spotBtns = document.querySelectorAll('.spot-btn')

const randomBtn = document.querySelector('#random-spot-btn')
// 現在表示中のインデックス番号を記録する変数
let currentIndex = 0;

const updateView = (index) => {
    for (let i = 0; i < spotBtns.length; i++) {
        spotBtns[i].classList.remove('is-active')
    }
    spotBtns[index].classList.add('is-active');
    spotImage.setAttribute('src', spotImages[index]);
    spotTitle.textContent = spotTitles[index];
    spotDesc.textContent = spotDescs[index];

}
updateView(0);

for (let i = 0; i < spotBtns.length; i++) {
    spotBtns[i].addEventListener('click', () => {
        updateView(i);
    })
    currentIndex = i;

}

randomBtn.addEventListener('click', () => {
    let index = Math.floor(Math.random() * spotImages.length);

    while (currentIndex === index) {
        index = Math.floor(Math.random() * spotImages.length);
    }
    updateView(index);
    currentIndex = index;
})
