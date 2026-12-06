const { getQuantityDiscount, getCategoryDiscount, getTotal } = require('../src/pricing');

describe('Модуль pricing', () => {
  describe('getQuantityDiscount', () => {
    test('возвращает скидку в зависимости от количества (граничные условия)', () => {
      const itemBase = { id: '1', title: 'Товар', price: 100, category: 'books' };
      expect(getQuantityDiscount({ ...itemBase, quantity: 2 })).toBe(0);
      expect(getQuantityDiscount({ ...itemBase, quantity: 3 })).toBe(15);
      expect(getQuantityDiscount({ ...itemBase, quantity: 5 })).toBe(50);
      expect(getQuantityDiscount({ ...itemBase, quantity: 10 })).toBe(150);
    });
  });

  describe('getCategoryDiscount', () => {
    test('даёт 5% на книги и 7% на электронику при subtotal >= 10000', () => {
      const cart = [
        { id: '1', title: 'Книга', price: 2000, quantity: 1, category: 'books' },
        { id: '2', title: 'Ноутбук', price: 10000, quantity: 1, category: 'electronics' }
      ];
      expect(getCategoryDiscount(cart)).toBeCloseTo(800);
    });
  });

  describe('getTotal', () => {
    test('обычная корзина — итог равен subtotal − сумма всех скидок', () => {
      const cart = [
        { id: '1', title: 'Книга', price: 1000, quantity: 10, category: 'books' }
      ];
      expect(getTotal(cart)).toBe(7700);
    });

    test('не уходит в минус и учитывает все скидки (проверка защиты Math.max)', () => {
      const cart = [
        { id: '1', title: 'Возврат товара', price: -1000, quantity: 100, category: 'books' }
      ];
      expect(getTotal(cart)).toBe(0);
    });
  });
});
