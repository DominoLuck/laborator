// 3.4 — поиск, фильтр, сортировка; 3.5 — выдача книги

const library = new Library({ books, users, loans });
library.currentUser = users[0]; // «пока нет входа»

const state = { query: "", genre: "", sortKey: "", sortDir: 1 };

function refresh() {
    renderCatalog(library.find(state));
}

function createRow(book) {
    const tr = document.createElement("tr");
    tr.className = "book";
    tr.dataset.id = book.id;
    tr.dataset.genre = book.genre;
    tr.dataset.available = book.available;

    const title = document.createElement("td");
    title.className = "title";
    title.textContent = book.title;

    const author = document.createElement("td");
    author.className = "author";
    author.textContent = book.author;

    const year = document.createElement("td");
    year.className = "year";
    year.textContent = book.year;

    const genre = document.createElement("td");
    genre.className = "genre";
    genre.textContent = book.genre;

    const rating = document.createElement("td");
    rating.className = "rating";
    rating.textContent = book.rating;

    const action = document.createElement("td");
    const btn = document.createElement("button");
    btn.className = "take";
    btn.type = "button";
    btn.textContent = book.available ? "Взять" : "Выдана";
    btn.disabled = !book.available;
    btn.addEventListener("click", () => take(book.id));
    action.append(btn);

    tr.append(title, author, year, genre, rating, action);
    return tr;
}

function renderCatalog(list) {
    const tbody = document.querySelector("#books tbody");
    tbody.replaceChildren();
    list.forEach(book => tbody.append(createRow(book)));
    renderMyBooks();
}

function renderMyBooks() {
    const myList = document.getElementById("my-list");
    myList.replaceChildren();

    if (!library.currentUser) return;

    library.getActiveLoans(library.currentUser.id).forEach(loan => {
        const book = books.find(b => b.id === loan.bookId);
        const li = document.createElement("li");
        li.dataset.bookId = loan.bookId;
        li.textContent = `${book.title} — взята ${loan.takenAt}`;
        myList.append(li);
    });
}

function take(bookId) {
    try {
        library.takeBook(bookId);
        refresh();
    } catch (e) {
        alert(e.message);
    }
}

const qInput = document.querySelector('#search-form input[name="q"]');
const genreSelect = document.querySelector('#search-form select[name="genre"]');
const searchForm = document.getElementById("search-form");

qInput.addEventListener("input", (e) => {
    state.query = e.target.value;
    refresh();
});

genreSelect.addEventListener("change", (e) => {
    state.genre = e.target.value;
    refresh();
});

searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    refresh();
});

document.querySelectorAll("th[data-sort]").forEach(th => {
    th.addEventListener("click", () => {
        const key = th.dataset.sort;
        if (state.sortKey === key) {
            state.sortDir = -state.sortDir;
        } else {
            state.sortKey = key;
            state.sortDir = 1;
        }
        refresh();
    });
});

refresh();