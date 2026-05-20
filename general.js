const express = require('express');
const public_users = express.Router();

let books = {
    "1": {
        "isbn": "1",
        "title": "Things Fall Apart",
        "author": "Chinua Achebe",
        "reviews": {}
    },
    "2": {
        "isbn": "2",
        "title": "Fairy Tales",
        "author": "Hans Christian Andersen",
        "reviews": {}
    },
    "3": {
        "isbn": "3",
        "title": "The Divine Comedy",
        "author": "Dante Alighieri",
        "reviews": {}
    },
    "4": {
        "isbn": "4",
        "title": "The Epic Of Gilgamesh",
        "author": "Unknown",
        "reviews": {}
    },
    "5": {
        "isbn": "5",
        "title": "The Book Of Job",
        "author": "Unknown",
        "reviews": {}
    },
    "6": {
        "isbn": "6",
        "title": "One Thousand and One Nights",
        "author": "Unknown",
        "reviews": {}
    },
    "7": {
        "isbn": "7",
        "title": "Njál's Saga",
        "author": "Unknown",
        "reviews": {}
    },
    "8": {
        "isbn": "8",
        "title": "Pride and Prejudice",
        "author": "Jane Austen",
        "reviews": {}
    },
    "9": {
        "isbn": "9",
        "title": "Le Père Goriot",
        "author": "Honoré de Balzac",
        "reviews": {}
    },
    "10": {
        "isbn": "10",
        "title": "Molloy, Malone Dies, The Unnamable, the trilogy",
        "author": "Samuel Beckett",
        "reviews": {}
    }
};

public_users.get('/', function (req, res) {
    return res.status(200).json(books);
});

public_users.get('/isbn/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    return res.status(200).json(books[isbn]);
});

public_users.get('/author/:author', function (req, res) {
    const author = req.params.author;

    const filtered = Object.values(books).filter(
        book => book.author.toLowerCase() === author.toLowerCase()
    );

    return res.status(200).json(filtered);
});

public_users.get('/title/:title', function (req, res) {
    const title = req.params.title;

    const filtered = Object.values(books).filter(
        book => book.title.toLowerCase() === title.toLowerCase()
    );

    return res.status(200).json(filtered);
});

public_users.get('/review/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    return res.status(200).json(books[isbn].reviews);
});

module.exports.general = public_users;