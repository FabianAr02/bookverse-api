const API_URL = "https://006cc2f1-d1d0-4e22-8dae-c540b3c88bcb.mock.pstmn.io";

const booksContainer = document.getElementById("books");
const searchInput = document.getElementById("search");

let books = [];

fetch(API_URL)
    .then(response => response.json())
    .then(data => {
        books = data;
        showBooks(data);
    });

function showBooks(data){

    booksContainer.innerHTML = "";

    data.forEach(book => {

        booksContainer.innerHTML += `
            <div class="card">
                <img src="${book.imagen}" alt="${book.titulo}">
                
                <div class="card-content">
                    <h2>${book.titulo}</h2>

                    <p><strong>Autor:</strong> ${book.autor}</p>

                    <p><strong>Género:</strong> ${book.genero}</p>

                    <p class="rating">⭐ ${book.calificacion}</p>
                </div>
            </div>
        `;
    });
}

searchInput.addEventListener("input", () => {

    const text = searchInput.value.toLowerCase();

    const filtered = books.filter(book =>
        book.titulo.toLowerCase().includes(text)
    );

    showBooks(filtered);
});