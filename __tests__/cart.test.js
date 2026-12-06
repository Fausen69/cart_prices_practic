const { createCart, addItem, removeItem, countItems } = require('../src/cart');

describe('Модуль cart', () => {
  test('createCart возвращает пустой массив', () => {
    expect(createCart()).toEqual([]);
  });

  test('addItem добавляет новый товар', () => {
    const cart = createCart();
    const item = { id: '1', title: 'Товар 1', price: 100, quantity: 1, category: 'books' };
    const newCart = addItem(cart, item);
    
    expect(newCart).toHaveLength(1);
    expect(newCart[0]).toEqual(item);
  });

  test('addItem увеличивает количество существующего товара', () => {
    const cart = createCart();
    const item1 = { id: '1', title: 'Товар 1', price: 100, quantity: 2, category: 'books' };
    const item2 = { id: '1', title: 'Товар 1', price: 100, quantity: 3, category: 'books' };
    
    const cart1 = addItem(cart, item1);
    const cart2 = addItem(cart1, item2);
    
    expect(cart2).toHaveLength(1);
    expect(cart2[0].quantity).toBe(5);
  });

  test('removeItem удаляет товар по id', () => {
    const cart = [
      { id: '1', title: 'Товар 1', price: 100, quantity: 1, category: 'books' },
      { id: '2', title: 'Товар 2', price: 200, quantity: 1, category: 'electronics' }
    ];
    const newCart = removeItem(cart, '1');
    
    expect(newCart).toHaveLength(1);
    expect(newCart[0].id).toBe('2');
  });

  test('countItems считает общее количество единиц', () => {
    const cart = [
      { id: '1', title: 'Товар 1', price: 100, quantity: 2, category: 'books' },
      { id: '2', title: 'Товар 2', price: 200, quantity: 3, category: 'electronics' }
    ];
    expect(countItems(cart)).toBe(5);
  });
});
