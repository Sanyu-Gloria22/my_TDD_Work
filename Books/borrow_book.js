function borrow_book(book_title, availableBooks) {
  // check if the book is available
  const bookIndex = availableBooks.indexOf(book_title);

  if (bookIndex !== -1) {
    // remove the book from the list
    availableBooks.splice(bookIndex, 1);
    return `You have borrowed '${book_title}'.`;
  } else {
    return `Sorry, '${book_title}' is not available.`;
  }
}

module.exports = borrow_book;
