// const randomBtn = document.querySelector('#random-plan-btn');
// const planBtns = document.querySelectorAll('.plan-btn');

// const planImage = document.querySelector('#plan-image');
// const planTitle = document.querySelector('#plan-title');
// const planUnitPrice = document.querySelector('#plan-unit-price');

// // 2. ツアープランのデータ配列
// const planTitles = [
//     '北海道グルメ満喫 3日間',
//     '京都・古都の歴史めぐり 3日間',
//     '沖縄美ら海リゾート滞在 4日間'
// ];

// const planImages = [
//     'https://picsum.photos/id/1018/700/360',
//     'https://picsum.photos/id/1043/700/360',
//     'https://picsum.photos/id/1015/700/360'
// ];

// const planPrices = [35000, 28000, 42000];

// let lastNum = 0;


// const minusBtn = document.querySelector('#minus-btn');
// const plusBtn = document.querySelector('#plus-btn');

// const openConfirmBtn = document.querySelector('#open-confirm-btn');
// const peopleCount = document.querySelector('#people-count');

// const totalPrice = document.querySelector('#total-price');
// let peolpleNum = 1;




// // unitPrice税抜料金;ount人数;
// const calcTotal = (unitPrice, count) => {
//     const total = unitPrice * count + (unitPrice * count * 0.1);
//     return total;
// }

// const updateView = (index) => {

//     for (let i = 0; i < planBtns.length; i++) {
//         planBtns[i].classList.remove('is-active');

//     }

//     planImage.setAttribute('src', planImages[index]);
//     planTitle.textContent = planTitles[index];
//     planUnitPrice.textContent = planPrices[index];
//     planBtns[index].classList.add('is-active');

//     totalPrice.textContent = calcTotal(planPrices[index], peolpleNum);
//     lastNum = index;
// }
// updateView(0);

// plusBtn.addEventListener('click', () => {
//     peolpleNum++;
//     peopleCount.textContent = peolpleNum;
//     totalPrice.textContent = calcTotal(planPrices[lastNum], peolpleNum);
// })
// minusBtn.addEventListener('click', () => {
//     if (peolpleNum > 1) {
//         peolpleNum--;
//     };
//     peopleCount.textContent = peolpleNum;
//     totalPrice.textContent = calcTotal(planPrices[lastNum], peolpleNum);
// })


// for (let i = 0; i < planBtns.length; i++) {
//     planBtns[i].addEventListener('click', () => {

//         updateView(i);
//         lastNum = i;
//     })
// }

// randomBtn.addEventListener('click', () => {
//     let randomNum = Math.floor(Math.random() * planBtns.length);
//     while (lastNum === randomNum) {
//         randomNum = Math.floor(Math.random() * planBtns.length);
//     }
//     updateView(randomNum);
// })

// const confirmModal = document.querySelector('#confirm-modal');
// const modalPlanTitle = document.querySelector('#modal-plan-title');
// const modalPlanCount = document.querySelector('#modal-people-count');
// const modalTotalPrice = document.querySelector('#modal-total-price');

// const closeIconBtn = document.querySelector('#close-modal-icon');
// const backBtn = document.querySelector('#back-btn');
// const modalOverlay = document.querySelector('#modal-overlay');


// openConfirmBtn.addEventListener('click', () => {
//     confirmModal.classList.add('is-open');
//     modalPlanTitle.textContent = planTitles[lastNum];
//     modalPlanCount.textContent = peolpleNum;

//     modalTotalPrice.textContent = calcTotal(planPrices[lastNum], peolpleNum);
// })
// const backBtns = () => {
//     confirmModal.classList.remove('is-open')
// }
// closeIconBtn.addEventListener('click', backBtns);
// backBtn.addEventListener('click', backBtns);
// modalOverlay.addEventListener('click', backBtns);

















// ２回目

// const randomBtn = document.querySelector('#random-plan-btn');
// const planBtns = document.querySelectorAll('.plan-btn');
// const planImage = document.querySelector('#plan-image');
// const planTitle = document.querySelector('#plan-title');
// const planUnitPrice = document.querySelector('#plan-unit-price');

// const totalPrice = document.querySelector('#total-price');


// const plusBtn = document.querySelector('#plus-btn');
// const minusBtn = document.querySelector('#minus-btn')
// const peopleCount = document.querySelector('#people-count');

// const openConfirmBtn = document.querySelector('#open-confirm-btn');
// const confirmModal = document.querySelector('#confirm-modal');
// const modalPlanTitle = document.querySelector('#modal-plan-title');
// const modalPlanCount = document.querySelector('#modal-people-count');
// const modalTotalPrice = document.querySelector('#modal-total-price');

// const closeIconBtn = document.querySelector('#close-modal-icon');
// const backBtn = document.querySelector('#back-btn');
// const modalOverlay = document.querySelector('#modal-overlay');


// // 2. ツアープランのデータ配列
// const planTitles = [
//     '北海道グルメ満喫 3日間',
//     '京都・古都の歴史めぐり 3日間',
//     '沖縄美ら海リゾート滞在 4日間'
// ];

// const planImages = [
//     'https://picsum.photos/id/1018/700/360',
//     'https://picsum.photos/id/1043/700/360',
//     'https://picsum.photos/id/1015/700/360'
// ];

// const planPrices = [35000, 28000, 42000];

// let currentPlanIndex = 0;
// let peoples = 1;
// let prices;

// const updateView = (index) => {
//     for (let i = 0; i < planBtns.length; i++) {
//         planBtns[i].classList.remove('is-active')
//     }
//     planTitle.textContent = planTitles[index];
//     planUnitPrice.textContent = planPrices[index];
//     planImage.setAttribute('src', planImages[index]);
//     planBtns[index].classList.add('is-active');
//     currentPlanIndex = index;
//     calcTotal(index, peoples);
// }
// const calcTotal = (index, people) => {
//     const total = planPrices[index] * people + (planPrices[index] * people) * 0.1;
//     totalPrice.textContent = total;
//     peopleCount.textContent = peoples;
//     return prices = total;

// }
// const removeClass = () => {
//     confirmModal.classList.remove('is-open');
// }


// updateView(0);
// calcTotal(currentPlanIndex, peoples)
// for (let i = 0; i < planBtns.length; i++) {
//     planBtns[i].addEventListener('click', () => {
//         updateView(i);

//     })
// }

// randomBtn.addEventListener('click', () => {
//     let randomNum = Math.floor(Math.random() * planBtns.length);
//     while (randomNum === currentPlanIndex) {
//         randomNum = Math.floor(Math.random() * planBtns.length);
//     }
//     updateView(randomNum);

// })

// plusBtn.addEventListener('click', () => {
//     peoples++;
//     calcTotal(currentPlanIndex, peoples);

// })
// minusBtn.addEventListener('click', () => {
//     if (peoples > 1) {
//         peoples--;
//         calcTotal(currentPlanIndex, peoples);
//     }
// })
// openConfirmBtn.addEventListener('click', () => {
//     confirmModal.classList.add('is-open');
//     modalPlanTitle.textContent = planTitles[currentPlanIndex];
//     modalPlanCount.textContent = peoples;
//     modalTotalPrice.textContent = prices;
// })
// backBtn.addEventListener('click', () => {
//     removeClass();
// })
// modalOverlay.addEventListener('click', removeClass);
// closeIconBtns.addEventListener('click', removeClass);



// ３回目
