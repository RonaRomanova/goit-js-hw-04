// Task 1 пакування товарів у контейнер

function isEnoughCapacity(products, containerSize) {
  // Обчислюємо загальну кількість товарів
  let totalQuantity = 0;
  // Проходимо по всіх значеннях об'єкта products
  for (let key in products) {
    totalQuantity += products[key];
  }
  // Перевіряємо, чи поміститься все в контейнер
  return totalQuantity <= containerSize;
}

// Перевірка коректності роботи (код нижче не змінювати)
console.log(isEnoughCapacity({ apples: 2, grapes: 3, carrots: 1 }, 8)); // true
console.log(isEnoughCapacity({ apples: 4, grapes: 6, lime: 16 }, 12)); // false
console.log(isEnoughCapacity({ apples: 1, lime: 5, tomatoes: 3 }, 14)); // true
console.log(isEnoughCapacity({ apples: 18, potatoes: 5, oranges: 2 }, 7)); // false
