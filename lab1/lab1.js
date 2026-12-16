// Задание 1.1 a

// 1
console.log(`Адрес стр:${location.href} \n  Имя:${location.pathname} \n ${navigator.language} \n ${window.innerWidth} \n ${window.innerHeight} \n ${navigator.onLine}`)

// 2
let name = prompt("Ваше имя?")
if (name === null) {
    console.log("Аноним")
} else {
    console.log(name);
}

// 3
// Через 3 секунды после запуска переведите страницу к разделу #my (меняем location.hash),
// а ещё через 3 секунды верните к #catalog.
setTimeout(() => {
    location.hash = "#my"
}, 3000)

setTimeout(() => {
    location.hash = "#catalog"
}, 6000)


// Задание 1.1. B
let seconds = 0;

const timer = setInterval(() => {
    seconds++;
    console.log(`Вы на странице ${seconds} с`);

    if (seconds === 10) {
        clearInterval(timer);
    }
}, 1000);


// Задание 1.2
// 1
const nav = document.querySelector("nav");
console.log("nav.childNodes:", nav.childNodes.length);
console.log("nav.children:", nav.children.length);

// 2
const myList = document.getElementById("my-list");
const my = document.getElementById("my");
const main = document.querySelector("main");

console.log("#my-list childNodes:", myList.childNodes.length, "children:", myList.children.length);
console.log("#my childNodes:", my.childNodes.length, "children:", my.children.length);
console.log("main childNodes:", main.childNodes.length, "children:", main.children.length);

// childNodes считает ВСЕ узлы, включая текстовые пробелы и переносы строк между тегами
// children считает только теги
// разница в кол-ве узлов

// 3
console.log("первый узел #my-list:", myList.firstChild.nodeType);
console.log("последний узел #my-list:", myList.lastChild.nodeType);


// B
function countNodes(node) {
    const result = {};
    result[node.nodeType] = (result[node.nodeType] || 0) + 1;

    for (const child of node.childNodes) {
        const sub = countNodes(child);
        for (const type in sub) {
            result[type] = (result[type] || 0) + sub[type];
        }
    }
    return result;
}

console.log(countNodes(document.body));


// Задание 1.3
// 1
const table = document.getElementById("books");

const headers = Array.from(table.tHead.rows[0].cells).map(cell => cell.textContent);
console.log("1. Названия колонок:", headers);

// 2
const authorRow = table.tBodies[0].rows[2];
console.log("2. Автор 3-й книги:", authorRow.cells[1].textContent);

// 3
console.log("3. Книги и годы:");
for (const row of table.tBodies[0].rows) {
    const title = row.cells[0].textContent;
    const year = row.cells[2].textContent;
    console.log(`${title} — ${year}`);
}

// 4
const lastHeader = table.tBodies[0].lastElementChild;
console.log("4. Последняя книга:", lastHeader.cells[0].textContent);

// 5
console.log("5. Обход строк (data-id):");
let currentRow = table.tBodies[0].firstElementChild;
while (currentRow) {
    console.log(currentRow.dataset.id);
    currentRow = currentRow.nextElementSibling;
}


// Задание 1.4

// 1
const allTitles = Array.from(document.querySelectorAll("tr.book .title"))
    .map(td => td.textContent);
console.log(allTitles);

// 2
const availableBook = document.querySelectorAll('tr.book[data-available="true"]').length;
console.log(availableBook);

// 3
const issuedTitles = Array.from(document.querySelectorAll('tr.book[data-available="false"] .title'))
    .map(td => td.textContent);
console.log(issuedTitles);

// 4
const fantasyBooks = Array.from(document.querySelectorAll('tr.book[data-genre="Фантастика"] .title'))
    .map(td => td.textContent);
console.log(fantasyBooks);

// 5
const bulgakovBooks = Array.from(document.querySelectorAll("tr.book"))
    .filter(row => row.textContent.includes("Булгаков"))
    .map(row => row.querySelector(".title").textContent);
console.log(bulgakovBooks);

// 6
const lastRow = document.querySelector("table#books tbody tr:last-child");
console.log(lastRow.querySelector(".title").textContent);

// 7
const evenRows = Array.from(document.querySelectorAll("table#books tbody tr:nth-child(even)"));
console.log(evenRows.map(r => r.querySelector(".title").textContent));

// 8
const sortableHeaders = Array.from(document.querySelectorAll("th[data-sort]"))
    .map(th => th.textContent);
console.log(sortableHeaders);

// 9
const hashLinks = Array.from(document.querySelectorAll('a[href^="#"]'))
    .map(a => a.getAttribute("href"));
console.log(hashLinks);

// 10
const requiredFields = document.querySelectorAll("#add-form [required]");
console.log(Array.from(requiredFields).map(el => el.name));

// B
function titlesByGenre(genre) {
    return Array.from(document.querySelectorAll(`tr.book[data-genre="${genre}"] .title`))
        .map(td => td.textContent);
}

console.log(titlesByGenre("Роман"));
console.log(titlesByGenre("Фантастика"));
console.log(titlesByGenre("Повесть"));


// Задание 1.5
// 1.1
for (const row of document.querySelectorAll("tr.book")) {
    row.remove();
}
console.log(document.getElementsByClassName("book").length);

// 1.2
table.tBodies[0].innerHTML = "";
console.log(document.getElementsByClassName("book").length);


