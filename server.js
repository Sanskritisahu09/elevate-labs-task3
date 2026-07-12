const express = require('express');
const app = express();
const PORT = 3000; // Port assignment

// Middleware to parse incoming JSON request payloads
app.use(express.json());

// In-memory array dataset simulating a database storage
let books = [
    { id: 1, title: "The White Tiger", author: "Aravind Adiga" },
    { id: 2, title: "Midnight's Children", author: "Salman Rushdie" }
];

// 1. GET /books - Retrieve all books currently in the system
app.get('/books', (req, res) => {
    res.status(200).json(books);
});

// 2. POST /books - Add a new unique book record
app.post('/books', (req, res) => {
    const { title, author } = req.body;

    // Direct input validation checks
    if (!title || !author) {
        return res.status(400).json({ error: "Title and Author parameters are required." });
    }

    const newBook = {
        id: books.length > 0 ? books[books.length - 1].id + 1 : 1,
        title,
        author
    };

    books.push(newBook);
    res.status(201).json({ message: "Book record created successfully.", book: newBook });
});

// 3. PUT /books/:id - Update properties of an existing book by ID
app.put('/books/:id', (req, res) => {
    const bookId = parseInt(req.params.id);
    const { title, author } = req.body;

    const bookIndex = books.findIndex(b => b.id === bookId);

    if (bookIndex === -1) {
        return res.status(404).json({ error: `Book record with ID ${bookId} was not found.` });
    }

    // Dynamic field updating logic
    if (title) books[bookIndex].title = title;
    if (author) books[bookIndex].author = author;

    res.status(200).json({ message: "Book entry updated successfully.", book: books[bookIndex] });
});

// 4. DELETE /books/:id - Evict an entry from the collection
app.delete('/books/:id', (req, res) => {
    const bookId = parseInt(req.params.id);
    const bookIndex = books.findIndex(b => b.id === bookId);

    if (bookIndex === -1) {
        return res.status(404).json({ error: `Book record with ID ${bookId} was not found.` });
    }

    const removedBook = books.splice(bookIndex, 1);
    res.status(200).json({ message: "Book record purged successfully.", book: removedBook[0] });
});

// Start the network listener context
app.listen(PORT, () => {
    console.log(`Server is running smoothly on network path: http://localhost:${PORT}`);
});