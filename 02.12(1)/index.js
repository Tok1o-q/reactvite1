
const carForm = document.getElementById('carForm');
const carsContainer = document.getElementById('carsContainer');
const clearBtn = document.getElementById('clearBtn');

let cars = JSON.parse(localStorage.getItem('cars')) || [];

function displayCars() {
    carsContainer.innerHTML = '';
    cars.forEach((car, index) => {
        const card = document.createElement('div');
        card.classList.add('car-card');

        card.innerHTML = `
    <img src="${car.photo}" alt="${car.brand} ${car.model}">
    <h3>${car.brand} ${car.model}</h3>
    <p>Рік: ${car.year}</p>
    <p>Колір: ${car.color}</p>
`;

        carsContainer.appendChild(card);
    });
}
displayCars();

// Додавання 
carForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const brand = document.getElementById('brand').value;
    const model = document.getElementById('model').value;
    const year = document.getElementById('year').value;
    const color = document.getElementById('color').value;
    const photo = document.getElementById('photo').value;
    const newCar = { brand, model, year, color, photo };
    cars.push(newCar);
    localStorage.setItem('cars', JSON.stringify(cars));
    displayCars();
    carForm.reset();
});

// Видалення
clearBtn.addEventListener('click', () => {
    cars = [];
    localStorage.removeItem('cars');
    displayCars();
});
