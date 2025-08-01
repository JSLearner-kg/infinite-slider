const buttonDown = document.querySelector('.infinity-slider__button-down');
const buttonUp = document.querySelector('.infinity-slider__button-up');
const images = document.querySelectorAll('.infinity-slider img');
let current = 2;

buttonDown.addEventListener('click', function () {
    images.forEach(image => image.classList.add('slide-hidden'));
    (current < images.length - 1) ? current++ : current = 0;
    images[current].classList.remove('slide-hidden');
    }
)

buttonUp.addEventListener('click', function () {
    images.forEach(image => image.classList.add('slide-hidden'));
    (current > 0) ? current-- : current = images.length - 1;
    images[current].classList.remove('slide-hidden');
    }
)
