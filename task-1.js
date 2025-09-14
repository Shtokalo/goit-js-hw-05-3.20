// document.addEventListener('DOMContentLoaded', function () {
//     const gallery = document.querySelector('.gallery');
//     const images = document.querySelectorAll('.image');
//     const fullImageContainer = document.getElementById('fullImageContainer');
//     const fullImage = document.getElementById('fullImage');

//     let currentIndex = 0;

//     document.addEventListener('keydown', function (event) {
//         if (event.key === 'ArrowRight') {
//             if (currentIndex < images.length - 1) {
//                 currentIndex++;
//                 scrollToImage(currentIndex);
//             }
//         } else if (event.key === 'ArrowLeft') {
//             if (currentIndex > 0) {
//                 currentIndex--;
//                 scrollToImage(currentIndex);
//             }
//         }
//     });

//     function scrollToImage(index) {
//         const image = images[index];
//         image.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
//     }

//     images.forEach((image, index) => {
//         image.addEventListener('click', () => {
//             fullImage.src = image.src;
//             fullImageContainer.style.display = 'flex';
//             currentIndex = index;
//         });
//     });

//     fullImageContainer.addEventListener('click', () => {
//         fullImageContainer.style.display = 'none';
//     });
// });
