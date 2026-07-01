# Snack Shop Order App

A beginner-friendly JavaScript terminal project.

The user can view a snack menu, add snacks to a cart, remove snacks, view the total, and checkout.

This project is designed for students who are learning:

- Functions
- Arrays
- Array iteration
- Spread operator
- Basic terminal interaction
- Testing with Jest

---

## Project Structure

```txt
snack-shop-order-app/
├── src/
│   ├── cartFunctions.js
│   ├── cli.js
│   └── menu.js
├── tests/
│   └── cartFunctions.test.js
├── package.json
└── README.md
```

---

## Main Files

### `src/menu.js`

Stores the snack menu as an array of objects.

Example:

```js
{ id: 1, name: 'Popcorn', price: 150 }
```

### `src/cartFunctions.js`

Stores the main functions that we test with Jest.

Functions include:

```js
findSnackById(snacks, snackId)
addSnackToCart(cart, snack)
removeSnackFromCart(cart, snackName)
calculateTotal(cart)
getSnackNames(cart)
countSnacks(cart)
getMostExpensiveSnack(cart)
```

### `src/cli.js`

Runs the interactive terminal app.

---

## Concepts Practiced

## 1. Functions

Example:

```js
function calculateTotal(cart) {
  return cart.reduce((total, snack) => total + snack.price, 0);
}
```

## 2. Array Iteration

This project uses common array methods:

### `find()`

Used to find one snack by ID.

```js
snacks.find((snack) => snack.id === snackId);
```

### `filter()`

Used to remove a snack from the cart.

```js
cart.filter((snack) => snack.name.toLowerCase() !== snackName.toLowerCase());
```

### `reduce()`

Used to calculate the total price.

```js
cart.reduce((total, snack) => total + snack.price, 0);
```

### `map()`

Used to get only the snack names.

```js
cart.map((snack) => snack.name);
```

### `forEach()`

Used to display items in the terminal.

```js
snacks.forEach((snack) => {
  console.log(snack.name);
});
```

## 3. Spread Operator

Used to add a snack to the cart without changing the original cart.

```js
return [...cart, snack];
```

---

## How to Install and Run the Project

## Step 1: Install Node.js

Make sure Node.js is installed on your computer.

Check your version:

```bash
node -v
npm -v
```

---

## Step 2: Install Project Dependencies

Inside the project folder, run:

```bash
npm install
```

This installs Jest and any other project dependencies.

---

## Step 3: Install Jest Manually, If Needed

Jest is already listed in this project's `package.json`.

If you are creating the project from scratch, install Jest with:

```bash
npm install --save-dev jest
```

Then add this script to `package.json`:

```json
"scripts": {
  "test": "jest",
  "start": "npm test && node src/cli.js"
}
```

---

## Step 4: Run the Tests

```bash
npm test
```

The tests check the functions before you run the app.

---

## Step 5: Run the App

```bash
npm start
```

This command first runs the tests. If the tests pass, the terminal app starts.

---

## Example App Flow

```txt
Welcome to the Snack Shop Order App!

What would you like to do?
1. View menu
2. Add snack to cart
3. Remove snack from cart
4. View cart
5. Checkout and exit
```

---

## Suggested Student Exercises

After students understand the project, ask them to try these changes:

1. Add more snacks to the menu.
2. Add a drink category.
3. Add a discount function.
4. Add quantity support.
5. Add a function that shows snacks cheaper than KES 150.
6. Write a Jest test for the new function.

---

## Why We Test First

We test the functions in `cartFunctions.js` before running the full terminal app.

This helps students confirm that the small pieces of logic work correctly before combining everything in the interactive app.
