const borrow_book = require ("./borrow_book");

test("borrows a book that is available", () => {
  const availableBooks = ["Moby Dick", "1984", "Pride and Prejudice"];
  const message = borrow_book("1984", availableBooks);

  expect(message).toBe("You have borrowed '1984'.");
  expect(availableBooks).toEqual(["Moby Dick", "Pride and Prejudice"]);
});

test("tries to borrow a book that is not available", () => {
  const availableBooks = ["Moby Dick", "Pride and Prejudice"];
  const message = borrow_book("The Hobbit", availableBooks);

  expect(message).toBe("Sorry, 'The Hobbit' is not available.");
  expect(availableBooks).toEqual(["Moby Dick", "Pride and Prejudice"]);
});

test("updates the book list after borrowing", () => {
  const availableBooks = ["1984", "Pride and Prejudice"];
  borrow_book("1984", availableBooks);

  expect(availableBooks).not.toContain("1984");
});

test("borrowing from an empty list", () => {
  const availableBooks = [];
  const message = borrow_book("1984", availableBooks);

  expect(message).toBe("Sorry, '1984' is not available.");
  expect(availableBooks).toEqual([]);
});

