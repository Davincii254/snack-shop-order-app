function findSnackById(snacks, snackId) {
  return snacks.find((snack) => snack.id === snackId);
}

function addSnackToCart(cart, snack) {
  if (!snack) {
    return cart;
  }

  return [...cart, snack];
}

function removeSnackFromCart(cart, snackName) {
  return cart.filter((snack) => snack.name.toLowerCase() !== snackName.toLowerCase());
}

function calculateTotal(cart) {
  return cart.reduce((total, snack) => total + snack.price, 0);
}

function getSnackNames(cart) {
  return cart.map((snack) => snack.name);
}

function countSnacks(cart) {
  return cart.length;
}

function getMostExpensiveSnack(cart) {
  if (cart.length === 0) {
    return null;
  }

  return cart.reduce((mostExpensive, snack) => {
    if (snack.price > mostExpensive.price) {
      return snack;
    }

    return mostExpensive;
  });
}

module.exports = {
  findSnackById,
  addSnackToCart,
  removeSnackFromCart,
  calculateTotal,
  getSnackNames,
  countSnacks,
  getMostExpensiveSnack
};
