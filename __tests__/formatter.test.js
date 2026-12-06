const { formatPrice, pluralizeItems } = require('../src/formatter');

describe('Модуль formatter', () => {
  describe('formatPrice', () => {
    test('форматирует число с копейками', () => {
      expect(formatPrice(1234.5)).toBe('1 234,50 ₽');
    });

    test('бросает ошибку для не-числа', () => {
      expect(() => formatPrice('100')).toThrow('Amount must be a number');
      expect(() => formatPrice(NaN)).toThrow('Amount must be a number');
    });
  });

  describe('pluralizeItems', () => {
    test('склоняет «товар» правильно (3 случая)', () => {
      expect(pluralizeItems(1)).toBe('1 товар');
      expect(pluralizeItems(3)).toBe('3 товара');
      expect(pluralizeItems(11)).toBe('11 товаров');
      expect(pluralizeItems(21)).toBe('21 товар');
      expect(pluralizeItems(104)).toBe('104 товара');
    });
  });
});
