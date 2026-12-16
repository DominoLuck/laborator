// 1.6
// массив всех строк tr.book
function getBookRows() {
    return Array.from(document.querySelectorAll("tr.book"));
}

// строка по data-id или null
function getRowByBookId(id) {
    return document.querySelector(`tr.book[data-id="${id}"]`);
}

// названия доступных книг
function getAvailableTitles() {
    return Array.from(document.querySelectorAll('tr.book[data-available="true"] .title'))
        .map(td => td.textContent);
}

// названия книг, чей автор содержит text (без учёта регистра)
function findByAuthor(text) {
    const needle = text.toLowerCase();
    return getBookRows()
        .filter(row => row.querySelector(".author").textContent.toLowerCase().includes(needle))
        .map(row => row.querySelector(".title").textContent);
}

// строка, в которой лежит кнопка (через closest)
function getRowFromButton(btn) {
    return btn.closest("tr");
}

// массив объектов как в задаче 6 разбора
function readBooks() {
    return getBookRows().map(row => ({
        id: row.dataset.id,
        title: row.querySelector(".title").textContent,
        author: row.querySelector(".author").textContent,
        year: Number(row.querySelector(".year").textContent),
        genre: row.dataset.genre,
        rating: Number(row.querySelector(".rating").textContent),
        available: row.dataset.available === "true"
    }));
}