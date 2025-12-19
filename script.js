class LibraryBook {
    constructor(bookId, title, author) {
        this.bookId = bookId;
        this.title = title;
        this.author = author;
        this.isIssued = false;
    }
}

let totalIssued = 0;

const book1 = new LibraryBook(101, "The Alchemist", "Paulo Coelho");
const book2 = new LibraryBook(102, "Wings of Fire", "A.P.J. Abdul Kalam");

const books = [book1, book2];

function issueBook() {
    const id = Number(document.getElementById("bookId").value);
    const book = books.find(b => b.bookId === id);

    if (!book) {
        alert("Book not found!");
        return;
    }

    if (!book.isIssued) {
        book.isIssued = true;
        totalIssued++;
        alert("Book issued successfully.");
    } else {
        alert("Book already issued.");
    }
}

function returnBook() {
    const id = Number(document.getElementById("bookId").value);
    const book = books.find(b => b.bookId === id);

    if (!book) {
        alert("Book not found!");
        return;
    }

    if (book.isIssued) {
        book.isIssued = false;
        totalIssued--;
        alert("Book returned successfully.");
    } else {
        alert("Book was not issued.");
    }
}

function showBooks() {
    let output = "";
    books.forEach(book => {
        output += `
        <p>
        <strong>Book ID:</strong> ${book.bookId}<br>
        <strong>Title:</strong> ${book.title}<br>
        <strong>Author:</strong> ${book.author}<br>
        <strong>Status:</strong> ${book.isIssued ? "Issued" : "Available"}
        </p>
        <hr>`;
    });
    document.getElementById("output").innerHTML = output;
}

function showTotalIssued() {
    document.getElementById("output").innerHTML =
        `<strong>Total Books Issued:</strong> ${totalIssued}`;
}
