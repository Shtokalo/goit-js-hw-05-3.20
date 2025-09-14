// const input = document.querySelector('#controls input');
// const createBtn = document.querySelector('[data-action="render"]');
// const destroyBtn = document.querySelector('[data-action="destroy"]');
// const boxesContainer = document.getElementById('boxes');

// createBtn.addEventListener('click', () => {
//     const amount = Number(input.value);
//     if (amount > 0) {
//         createBoxes(amount);
//     }
// });

// destroyBtn.addEventListener('click', destroyBoxes);

// function createBoxes(amount) {
//     destroyBoxes(); 

//     const fragment = document.createDocumentFragment();
//     let size = 30;

//     for (let i = 0; i < amount; i++) {
//         const box = document.createElement('div');
//         box.style.width = `${size}px`;
//         box.style.height = `${size}px`;
//         box.style.backgroundColor = getRandomColor();
//         box.style.borderRadius = '4px';
//         fragment.appendChild(box);
//         size += 10;
//     }

//     boxesContainer.appendChild(fragment);
// }

// function destroyBoxes() {
//     boxesContainer.innerHTML = '';
// }

// function getRandomColor() {
//     const r = Math.floor(Math.random() * 256);
//     const g = Math.floor(Math.random() * 256);
//     const b = Math.floor(Math.random() * 256);
//     return `rgb(${r}, ${g}, ${b})`;
// }
