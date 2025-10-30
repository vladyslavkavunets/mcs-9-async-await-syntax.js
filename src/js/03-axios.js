/*
 * Використовуємо бібліотеку https://axios-http.com/
 *
 * Використовуємо сервіс https://mockapi.io/ для бекенду
 */

import axios from 'axios';

/*
 * Read (GET)
 */

// const getBooks = () => {
//   return axios.get('https://690214ecb208b24affe4ec9a.mockapi.io/books');
// };

// getBooks()
//   .then(response => {
//     console.log(response);
//   })
//   .catch(err => {
//     console.log(err);
//   });

/*
 * Create (POST)
 */

// const addBook = bookInfo => {
//   return axios.post(
//     'https://690214ecb208b24affe4ec9a.mockapi.io/books',
//     bookInfo
//   );
// };

// addBook({
//   title: 'Тестова книга з CSS',
//   author: 'Я',
//   genres: ['CSS'],
// })
//   .then(book => {
//     console.log(book);
//   })
//   .catch(error => {
//     console.log(error);
//   });

// addBook({
//   title: 'Тестова книга з HTML',
//   author: 'Я',
//   genres: ['HTML'],
// })
//   .then(response => {
//     console.log(response);
//   })
//   .catch(error => {
//     console.log(error);
//   });

/*
 * Update (PUT/PATCH)
 */
// const updateBookById = (bookInfoForUpdate, bookId) => {
//   return axios.put(
//     `https://690214ecb208b24affe4ec9a.mockapi.io/books/${bookId}`,
//     bookInfoForUpdate
//   );
// };

// updateBookById({ title: 'Велика нова книга по NODEJS' }, 9)
//   .then(data => {
//     console.log(data);
//   })
//   .catch(err => {
//     console.log(err);
//   });

// updateBookById({ author: 'Я' }, 5)
//   .then(data => console.log(data))
//   .catch(err => console.log(err));

/*
 * Delete (DELETE)
 */
// const deleteBookById = bookId => {
//   return axios.delete(
//     `https://690214ecb208b24affe4ec9a.mockapi.io/books/${bookId}`
//   );
// };

// deleteBookById(13)
//   .then(data => console.log(data))
//   .catch(err => console.log(err));
