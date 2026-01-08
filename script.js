const image = document.getElementById('image');
const slider = document.querySelector('.slider');

const images = {
    0: ['Three Roundavels', 'https://cdn.pixabay.com/photo/2021/12/29/16/57/mountain-6902298_1280.jpg'],
    1: [' Bourke luck Potholes', 'https://cdn.pixabay.com/photo/2020/03/02/16/57/natural-potholes-4896237_640.jpg'],
    2: ['Lisbon Waterfall', 'https://cdn.pixabay.com/photo/2019/12/17/05/40/lisbon-4700781_640.jpg']
};

let pElement = document.createElement('p');
let currIndex = 0;

image.src = images[currIndex][1];
pElement.textContent = images[currIndex][0];
slider.appendChild(pElement);
image.style.opacity = 1;

setInterval(() => {
        currIndex = (currIndex + 1) % Object.keys(images).length;
        image.src = images[currIndex][1];
        pElement.textContent = images[currIndex][0];
        slider.appendChild(pElement);
        image.style.opacity = 1;
    }, 2000);  