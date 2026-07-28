class book {
    constructor(title, author, ISBN) {
        this.title = title;
        this.author = author;
        this.ISBN = ISBN;

    }
}

class library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book)
        return console.log("book added");

    }
    removeBook(ISBN) {
        this.books = this.books.filter(book => book.ISBN !== ISBN)
    }
    displayCatalog() {
        this.books.forEach(book => {
            console.log(book.title, "-", book.author, book.ISBN);

        })
    }
}

let lib = new library();

lib.addBook(new book("basics of javasvript", "NA", "0001"));
lib.addBook(new book("basic of c++", "NA", "0002"));
lib.displayCatalog();
