const products = [{
        title: "Букет тюльпанов Любовь с первого взгляда ",
        description: "Состав: тюльпаны, нарциссы",
        button: ["Заказать"],
        price: "60руб.",
        img: "img/tulips1.jpg",

    },
    {
        title: "Букет тюльпанов Весеннее дыхание",
        description: "Состав: тюльпаны, гипсофиллы",
        button: ["Заказать"],
        price: "45руб.",
        img: "img/tulips2.jpg",

    },
    {
        title: "Букет тюльпанов Минималисткая красота",
        description: "Состав: тюльпаны",
        button: ["Заказать"],
        price: "65руб.",
        img: "img/tulips3.jpg",

    },
    {
        title: "Букет роз Нежноcть",
        description: "Состав: тюльпаны, нарциссы",
        button: ["Заказать"],
        price: "60руб.",
        img: "img/roses1.jpg",

    },
    {
        title: "Букет роз Вечная классика",
        description: "Состав: розы, самшит",
        button: ["Заказать"],
        price: "50руб.",
        img: "img/roses2.jpg",

    },
    {
        title: "Букет роз Гармония",
        description: "Состав: розы, гипсофила, самшит",
        button: ["Заказать"],
        price: "65руб.",
        img: "img/roses3.jpg",

    },
    {
        title: "Букет пионов Ароматная сказка",
        description: "Состав: пионы",
        button: ["Заказать"],
        price: "115руб.",
        img: "img/pions1.jpg",

    },
    {
        title: "Букет пионов Пионовый сон",
        description: "Состав: пионы, самшит",
        button: ["Заказать"],
        price: "100руб.",
        img: "img/pions2.jpg",

    },
    {
        title: "Букет альстромерий Танец цветов",
        description: "Состав: альстромерии",
        button: ["Заказать"],
        price: "70руб.",
        img: "img/alstromeria.jpg",

    },
    {
        title: "Букет гортензий Цветочный шарм",
        description: "Состав: гортензии 3-х цветов",
        button: ["Заказать"],
        price: "85руб.",
        img: "img/hydrangeas1.jpg",

    },
    {
        title: "Букет гортензий Нежный румянец",
        description: "Состав: гортензия, самшит",
        button: ["Заказать"],
        price: "55руб.",
        img: "img/hydrangeas2.jpg",

    },
    {
        title: "Букет хризантем Тайна осени",
        description: "Состав: хризантемы, кустовые розы",
        button: ["Заказать"],
        price: "85руб.",
        img: "img/chrysanthemums.jpg",

    },
    {
        title: "Сборный букет Сказка о цветах",
        description: "Состав: одноголавые розы, кустовые розы, гипсофилы, эустома, самшит",
        button: ["Заказать"],
        price: "115руб.",
        img: "img/bouquet1.jpg",

    },
    {
        title: "Сборный букет Феерия природы",
        description: "Состав: одноголавые розы, орхидея, гортензия, эустома, астра",
        button: ["Заказать"],
        price: "95руб.",
        img: "img/bouquet2.jpg",

    },
    {
        title: "Сборный букет Секрет весны",
        description: "Состав: французская розы, кустовые розы, эустома, самшит",
        button: ["Заказать"],
        price: "120руб.",
        img: "img/bouquet3.jpg",

    },
]

const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const flexContainer = document.querySelector('.flex-conteiner');
    const itemTemplate = document.getElementById('item-template');
    const nothingFound = document.getElementById('nothing-found');

    // Создаем карточку товара
    function createProductCard(product) {
        const card = itemTemplate.content.cloneNode(true);
        card.querySelector('img').src = product.img;
        card.querySelector('.card-title').textContent = product.title;
        card.querySelector('.card-text').textContent = product.description;
        card.querySelector('.price').textContent = product.price;
        card.querySelector('.button-black').textContent = product.button;
        return card;
    }

    // Показываем продукты
    function displayProducts(productsToDisplay) {
        flexContainer.innerHTML = '';
        nothingFound.textContent = '';

        if (productsToDisplay.length === 0) {
            nothingFound.textContent = 'К сожалению, по вашему запросу ничего не найдено.';
        } else {
            productsToDisplay.forEach(product => {
                flexContainer.appendChild(createProductCard(product));
            });
        }
    }

    // Первоначальное наполнение каталога всеми товарами
    displayProducts(products);

    // Обрабатываем поиск товаров
    function searchProducts() {
        const searchTerm = searchInput.value.toLowerCase();
        const filteredProducts = products.filter(product =>
            product.title.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        );
        displayProducts(filteredProducts);
    }

    // Очистка поля поиска после выполнения поиска
    function clearSearchField() {
        searchInput.value = '';
    }

    // Назначаем обработчики событий
    searchInput.addEventListener('input', searchProducts);
    searchBtn.addEventListener('click', () => {
        searchProducts();
        scrollToCatalog();
        clearSearchField(); // Очищаем поле поиска после окончания поиска
    });


searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        searchProducts();
        scrollToCatalog();
        clearSearchField(); 
    }
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault(); 
            const targetId = link.getAttribute('href'); 
            const targetElement = document.querySelector(targetId);             
            window.scrollTo({
                top: targetElement.offsetTop,
                behavior: 'smooth'
            });
        });
    });


function scrollToCatalog() {
    const catalogSection = document.querySelector('.catalog');
    catalogSection.scrollIntoView({ behavior: 'smooth' });
}

