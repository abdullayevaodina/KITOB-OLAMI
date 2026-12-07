
const books = [
    {
        id: 1,
        title: "O‘tkan kunlar",
        author: "Abdulla Qodiriy",
        category: "Badiiy",
        price: 45000,
        image: "O'tkan kunlar.jpg"
    },
    {
        id: 2,
        title: "Mehrobdan chayon",
        author: "Abdulla Qodiriy",
        category: "Badiiy",
        price: 50000,
        image: "Mehrobdan chayon.jpg"
    },
    {
        id: 3,
        title: "Atom odatlar",
        author: "James Clear",
        category: "Ilmiy",
        price: 65000,
        image: "Atom odatlar.jpg"
    },
    {
        id: 4,
        title: "Boy ota, kambag‘al ota",
        author: "Robert Kiyosaki",
        category: "Ilmiy",
        price: 55000,
        image: "Boy ota, kambag‘al ota.jpg"
    },
    {
        id: 5,
        title: "Sariq devni minib",
        author: "Xudoyberdi To‘xtaboyev",
        category: "Bolalar",
        price: 40000,
        image: "Sariq devni minib.jpg"
    },
    {
        id: 6,
        title: "Shum bola",
        author: "G‘afur G‘ulom",
        category: "Badiiy",
        price: 42000,
        image: "Shum bola.jpg"
    },
    {
        id: 7,
        title: "Kichkina shahzoda",
        author: "Antuan de Sent-Ekzyuperi",
        category: "Bolalar",
        price: 38000,
        image: "Kichkina shahzoda.jpg"
    },
    {
        id: 8,
        title: "Dunyoning ishlari",
        author: "O‘tkir Hoshimov",
        category: "Badiiy",
        price: 48000,
        image: "Dunyoning ishlari.jpg"
    }
];

const bookGrid = document.getElementById("bookGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const cartCount = document.getElementById("cartCount");
const cartButton = document.getElementById("cartButton");

let cart = [];

function renderBooks(list) {
    bookGrid.innerHTML = "";

    if (list.length === 0) {
        bookGrid.innerHTML = "<p>Kitob topilmadi.</p>";
        return;
    }

    list.forEach(book => {
        const card = document.createElement("article");
        card.className = "book-card";

        card.innerHTML = `
            <div class="book-cover">
                <img src="${book.image}" alt="${book.title}">
            </div>
            <div class="book-info">
                <h3>${book.title}</h3>
                <p>${book.author}</p>
                <div class="book-price">
                    ${book.price.toLocaleString("uz-UZ")} so‘m
                </div>
                <button data-id="${book.id}" class="add-to-cart">
                    Savatchaga qo‘shish
                </button>
            </div>
        `;

        bookGrid.appendChild(card);
    });
}

function filterBooks() {
    const searchText = searchInput.value
        .toLowerCase()
        .trim()
        .replace(/[‘’']/g, "");

    const category = categoryFilter.value;

    const filteredBooks = books.filter(book => {
        const bookTitle = book.title.toLowerCase().replace(/[‘’']/g, "");
        const bookAuthor = book.author.toLowerCase().replace(/[‘’']/g, "");

        const matchesSearch =
            bookTitle.includes(searchText) ||
            bookAuthor.includes(searchText);

        const matchesCategory =
            category === "all" || book.category === category;

        return matchesSearch && matchesCategory;
    });

    renderBooks(filteredBooks);
}

function updateCart() {
    const total = cart.reduce((sum, book) => sum + book.quantity, 0);
    cartCount.textContent = total;
}

bookGrid.addEventListener("click", function(event) {
    const button = event.target.closest(".add-to-cart");

    if (!button) return;

    const id = Number(button.dataset.id);
    const existingBook = cart.find(book => book.id === id);

    if (existingBook) {
        existingBook.quantity++;
    } else {
        const book = books.find(book => book.id === id);
        cart.push({ ...book, quantity: 1 });
    }

    updateCart();

    button.textContent = "✓ Qo‘shildi";

    setTimeout(() => {
        button.textContent = "Savatchaga qo‘shish";
    }, 1000);
});

cartButton.addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Savatchangiz hozircha bo‘sh!");
        return;
    }

    const details = cart.map(book =>
        `${book.title} — ${book.quantity} dona`
    ).join("\n");

    const total = cart.reduce(
        (sum, book) => sum + book.price * book.quantity,
        0
    );

    alert(
        "Savatchangiz:\n\n" +
        details +
        "\n\nJami: " + total.toLocaleString("uz-UZ") + " so‘m"
    );
});

searchInput.addEventListener("input", filterBooks);
categoryFilter.addEventListener("change", filterBooks);

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Xabaringiz qabul qilindi! Rahmat.");
    contactForm.reset();
});

renderBooks(books);