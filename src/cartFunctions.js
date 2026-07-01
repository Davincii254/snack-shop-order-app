// ============================================================
// cartFunctions.js
// This file contains all the helper functions for managing
// a shopping cart full of snacks. Each function does one
// specific job, which makes the code easier to read and test.
// ============================================================


// ------------------------------------------------------------
// findSnackById
// ------------------------------------------------------------
// PURPOSE: Search through a list of snacks and find the one
//          whose "id" matches the given snackId.
//
// PARAMETERS:
//   snacks  - an array of snack objects, e.g.
//             [{ id: 1, name: "Chips", price: 1.5 }, ...]
//   snackId - the id number we are looking for
//
// RETURNS: The matching snack object, or `undefined` if not found.
//
// HOW IT WORKS:
//   Array.find() loops through every item in the array and
//   stops as soon as it hits one where the condition is true.
//   The arrow function "(snack) => snack.id === snackId"
//   checks whether the current snack's id equals snackId.
// ------------------------------------------------------------
function findSnackById(snacks, snackId) {
  return snacks.find((snack) => snack.id === snackId);
}


// ------------------------------------------------------------
// addSnackToCart
// ------------------------------------------------------------
// PURPOSE: Add a new snack to the cart without changing the
//          original cart array (we create a brand-new array).
//
// PARAMETERS:
//   cart  - the current array of snacks already in the cart
//   snack - the new snack object to add
//
// RETURNS: A new array that contains everything that was in
//          the old cart PLUS the new snack at the end.
//
// HOW IT WORKS:
//   The spread operator "..." copies all existing items from
//   `cart` into a new array, then places `snack` after them.
//   This pattern is called "immutability" — we never mutate
//   (change) the original array; we always return a fresh one.
// ------------------------------------------------------------
function addSnackToCart(cart, snack) {
  return [...cart, snack];
}


// ------------------------------------------------------------
// removeSnackFromCart
// ------------------------------------------------------------
// PURPOSE: Remove every snack whose name matches `snackName`
//          from the cart.
//
// PARAMETERS:
//   cart      - the current array of snacks in the cart
//   snackName - the name of the snack to remove (string)
//
// RETURNS: A new array containing only the snacks whose names
//          do NOT match `snackName`.
//
// HOW IT WORKS:
//   Array.filter() keeps items where the condition is TRUE
//   and discards items where it is FALSE.
//   We call .toLowerCase() on both names so the comparison
//   is case-insensitive — "Chips" and "chips" are treated
//   the same way.
// ------------------------------------------------------------
function removeSnackFromCart(cart, snackName) {
  return cart.filter(
    (snack) => snack.name.toLowerCase() !== snackName.toLowerCase()
  );
}


// ------------------------------------------------------------
// calculateTotal
// ------------------------------------------------------------
// PURPOSE: Add up the prices of all snacks in the cart to
//          get the grand total.
//
// PARAMETERS:
//   cart - the current array of snacks in the cart
//
// RETURNS: A single number representing the total price.
//
// HOW IT WORKS:
//   Array.reduce() works like a running tally:
//     - `total` starts at 0 (the second argument to reduce)
//     - For each `snack`, we add snack.price to the running total
//     - After the last snack, we return the final total
//
//   Example with [{ price: 1.5 }, { price: 2.0 }]:
//     Round 1: total = 0 + 1.5 = 1.5
//     Round 2: total = 1.5 + 2.0 = 3.5  ← final result
// ------------------------------------------------------------
function calculateTotal(cart) {
  return cart.reduce((total, snack) => total + snack.price, 0);
}


// ------------------------------------------------------------
// getSnackNames
// ------------------------------------------------------------
// PURPOSE: Extract just the names of every snack in the cart
//          into a simple list (array of strings).
//
// PARAMETERS:
//   cart - the current array of snack objects in the cart
//
// RETURNS: A new array of strings, one name per snack.
//          e.g. ["Chips", "Cookies", "Soda"]
//
// HOW IT WORKS:
//   Array.map() transforms every item in an array into
//   something else. Here it turns each snack object into
//   just its .name property.
// ------------------------------------------------------------
function getSnackNames(cart) {
  return cart.map((snack) => snack.name);
}


// ------------------------------------------------------------
// countSnacks
// ------------------------------------------------------------
// PURPOSE: Tell us how many snacks are currently in the cart.
//
// PARAMETERS:
//   cart - the current array of snacks in the cart
//
// RETURNS: A number — the total count of items in the cart.
//
// HOW IT WORKS:
//   Every JavaScript array has a built-in `.length` property
//   that holds the number of items in it. We simply return it.
// ------------------------------------------------------------
function countSnacks(cart) {
  return cart.length;
}


// ------------------------------------------------------------
// getMostExpensiveSnack
// ------------------------------------------------------------
// PURPOSE: Find and return the single most expensive snack
//          in the cart.
//
// PARAMETERS:
//   cart - the current array of snack objects in the cart
//
// RETURNS: The snack object with the highest price, or `null`
//          if the cart is empty (nothing to compare).
//
// HOW IT WORKS:
//   1. We first guard against an empty cart — if there are no
//      snacks, there is no "most expensive", so we return null.
//
//   2. We use Array.reduce() to compare snacks side by side:
//      - `mostExpensive` starts as the first snack in the array
//        (when no initial value is given, reduce uses index 0).
//      - For each subsequent `snack`, we ask:
//          "Is this snack more expensive than the current winner?"
//      - If YES  → the current snack becomes the new winner.
//      - If NO   → the old winner stays.
//      - At the end, the winner is the most expensive snack.
// ------------------------------------------------------------
function getMostExpensiveSnack(cart) {
  // Guard clause: if the cart is empty, return null immediately
  if (cart.length === 0) {
    return null;
  }

  return cart.reduce((mostExpensive, snack) => {
    // If this snack costs more than our current champion...
    if (snack.price > mostExpensive.price) {
      return snack;          // ...this snack becomes the new champion
    }

    return mostExpensive;    // Otherwise, the old champion keeps its title
  });
}


// ------------------------------------------------------------
// module.exports
// ------------------------------------------------------------
// PURPOSE: Make all these functions available to other files
//          that `require()` this module.
//
// HOW IT WORKS:
//   In Node.js, each file is its own module. Nothing inside
//   a file is visible to the outside world unless you explicitly
//   export it. We list every function we want to share here.
//
// USAGE IN ANOTHER FILE:
//   const { addSnackToCart, calculateTotal } = require('./cartFunctions');
// ------------------------------------------------------------
module.exports = {
  findSnackById,
  addSnackToCart,
  removeSnackFromCart,
  calculateTotal,
  getSnackNames,
  countSnacks,
  getMostExpensiveSnack
};
