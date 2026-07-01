const {
  findSnackById,
  addSnackToCart,
  removeSnackFromCart,
  calculateTotal,
  getSnackNames,
  countSnacks,
  getMostExpensiveSnack
} = require('../src/cartFunctions');

const snacks = [
  { id: 1, name: 'Popcorn', price: 150 },
  { id: 2, name: 'Soda', price: 100 },
  { id: 3, name: 'Chocolate', price: 120 }
];

describe('Snack Shop cart functions', () => {
  test('findSnackById returns the correct snack', () => {
    expect(findSnackById(snacks, 2)).toEqual({ id: 2, name: 'Soda', price: 100 });
  });

  test('findSnackById returns undefined when the snack does not exist', () => {
    expect(findSnackById(snacks, 99)).toBeUndefined();
  });

  test('addSnackToCart adds a snack without changing the original cart', () => {
    const cart = [];
    const updatedCart = addSnackToCart(cart, snacks[0]);

    expect(updatedCart).toEqual([{ id: 1, name: 'Popcorn', price: 150 }]);
    expect(cart).toEqual([]);
  });

  test('addSnackToCart returns the same cart when snack is missing', () => {
    const cart = [snacks[0]];

    expect(addSnackToCart(cart, undefined)).toEqual(cart);
  });

  test('removeSnackFromCart removes a snack by name', () => {
    const cart = [snacks[0], snacks[1], snacks[2]];

    expect(removeSnackFromCart(cart, 'Soda')).toEqual([snacks[0], snacks[2]]);
  });

  test('removeSnackFromCart is not case sensitive', () => {
    const cart = [snacks[0], snacks[1]];

    expect(removeSnackFromCart(cart, 'popcorn')).toEqual([snacks[1]]);
  });

  test('calculateTotal adds all snack prices', () => {
    const cart = [snacks[0], snacks[1], snacks[2]];

    expect(calculateTotal(cart)).toBe(370);
  });

  test('calculateTotal returns 0 for an empty cart', () => {
    expect(calculateTotal([])).toBe(0);
  });

  test('getSnackNames returns only the snack names', () => {
    const cart = [snacks[0], snacks[2]];

    expect(getSnackNames(cart)).toEqual(['Popcorn', 'Chocolate']);
  });

  test('countSnacks returns the number of snacks in the cart', () => {
    const cart = [snacks[0], snacks[1]];

    expect(countSnacks(cart)).toBe(2);
  });

  test('getMostExpensiveSnack returns the snack with the highest price', () => {
    const cart = [snacks[1], snacks[2], snacks[0]];

    expect(getMostExpensiveSnack(cart)).toEqual(snacks[0]);
  });

  test('getMostExpensiveSnack returns null for an empty cart', () => {
    expect(getMostExpensiveSnack([])).toBeNull();
  });
});
