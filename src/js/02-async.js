/*
 * Синтаксис async/await
 * try...catch
 */

// const foo = async () => {
//   const promise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve('Done!');
//     }, 1000);
//   });

//   const result = await promise;

//   console.log(result);
// };

// foo();

//TODO: Запит за книгами і обробка відповіді через async/await
// const fetchBooks = async () => {
//   try {
//     const response = await fetch(
//       'https://690214ecb208b24affe4ec9a.mockapi.io/books'
//     );

//     if (!response.ok) {
//       throw new Error(response.status);
//     }

//     const data = await response.json();

//     console.log(data);
//   } catch (err) {
//     console.log(err);
//   }
// };

// fetchBooks();

//TODO: Запит за книгами і обробка відповіді через async/await та then()/catch()
// const fetchBooks = async () => {
//   const response = await fetch(
//     'https://690214ecb208b24affe4ec9a.mockapi.io/books'
//   );

//   if (!response.ok) {
//     throw new Error(response.status);
//   }

//   return response.json();
// };

// fetchBooks()
//   .then(data => {
//     console.log(data);
//   })
//   .catch(err => {
//     console.log(err);
//   });

//TODO: Запити за книгами і обробка відповіді через async/await на верхньому рівні модуля
// const fetchBooks = async () => {
//   const response = await fetch(
//     'https://690214ecb208b24affe4ec9a.mockapi.io/books'
//   );

//   if (!response.ok) {
//     throw new Error(response.status);
//   }

//   return response.json();
// };

// try {
//   const data = await fetchBooks();

//   console.log(data);
// } catch (err) {
//   console.log(err);
// }

//TODO: Є «звичайна» функція foo. Як можна всередині неї отримати результат виконання async-функції без використання оператора await?
const fetchPosts = async () => {
  const response = await fetch('http://jsonplaceholder.typicode.com/posts');

  return response.json();
};

const foo = () => {
  fetchPosts()
    .then(data => {
      console.log(data);
    })
    .catch(err => {
      console.log(err);
    });
};

foo();
