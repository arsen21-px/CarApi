const API_URL = 'https://6884448a745306380a37e10a.mockapi.io/api/v1/SportCars';

const main = document.querySelector('main');
const ctg = document.querySelectorAll('.ctgs button');
const select = document.getElementById('select');
const search = document.getElementById('cearch');
const mInput = document.querySelectorAll('.modal input');
const send = document.querySelector('.send');
const addBtn = document.querySelector('.add');
const modal = document.querySelector('.modal');
const over = document.querySelector('.over');

let SportCars = [];

search.addEventListener('input', () => {
    const value = search.value.trim().toLowerCase();
    const filtered = SportCars.filter(car => car.name.toLowerCase().includes(value));
    render(filtered);
});

addBtn.addEventListener('click', () => {
    over.style.display = 'flex';
    document.body.style.overflow = 'hidden';
});

send.addEventListener('click', () => {
    const newUser = {
        name: mInput[0].value,
        price: mInput[1].value,
        image: mInput[2].value,
        engine: mInput[3].value,
        seats: mInput[4].value,
        benzine: mInput[5].value,
        country: mInput[6].value,
        flag: mInput[7].value,
        color: mInput[8].value,
        category: mInput[8].value
    };

    fetch(API_URL, {
        method: "POST",
        body: JSON.stringify(newUser),
        headers: {
            "Content-type": "application/json"
        }
    })
        .then(res => res.json())
        .then(() => {
            over.style.display = 'none';
            document.body.style.overflow = '';
            getCars();
        })
        .catch(err => console.log(err));
});

function render(cars) {
    main.innerHTML = '';

    for (const car of cars) {
        let colorStyle = car.color?.toLowerCase() === 'white'
            ? 'color: black; background-color: white; padding: 2px 6px; border: 1px solid #ccc; border-radius: 5px;'
            : `color: ${car.color?.toLowerCase()
            }`;

        main.innerHTML += `
        <div class="theCar" data-id="${car.id}">
            <div class="head">
                <h3>${car.name}</h3>
                <h2>${car.price}</h2>
            </div>
            <img class="carImg" src="${car.image}" alt="">
                <div class="foot">
                    <div class="infor">
                        <div>
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4EV11NcHIsCFd-sZYNPNB3HPRQ34HIzQe1Q&s" alt="">
                                <span class="sp">${car.engine}</span>
                        </div>
                        <div>
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbYqqmDcKMZiX1RwGQ2-nWsy8qU9Agx7r76w&s" alt="">
                                <span>${car.seats}</span>
                        </div>
                        <div>
                            <i class="bi bi-pc-display"></i>
                            <span>${car.benzine}</span>
                        </div>
                    </div>
                    <img class="country" src="${car.flag}" alt="">
                        <h4 class="color">Color: <span style="${colorStyle}">${car.color}</span></h4>
                </div>
        </div>`;
    }

    // Добавляем удаление
    // const cards = main.querySelectorAll('.theCar');
    // cards.forEach(card => {
    //     card.addEventListener('click', () => {
    //         const id = card.dataset.id;
    //         fetch(`${ API_URL } / ${ id }`, {
    //             method: 'DELETE'
    //         })
    //             .then(res => res.json())
    //             .then(() => getCars());
    //     });
    // });
}

async function getCars() {
    const res = await fetch(API_URL);
    SportCars = await res.json();
    render(SportCars);
}

getCars();

ctg.forEach(btn => {
    btn.addEventListener('click', () => {
        ctg.forEach(b => b.style.backgroundColor = '');
        btn.style.backgroundColor = '#D9E1FF';
        const name = btn.innerText;
        if (name === 'All') {
            render(SportCars);
        } else {
            const filtered = SportCars.filter(car => car.category === name);
            render(filtered);
        }
    });
});

select.addEventListener('change', () => {
    const value = select.value;
    if (!value) {
        render(SportCars);
    } else {
        const filtered = SportCars.filter(car => car.country === value);
        render(filtered);
    }
});

over.addEventListener('click', (e) => {
    if (!e.target.closest('.modal')) {
        over.style.display = 'none';
        document.body.style.overflow = '';
    }
});