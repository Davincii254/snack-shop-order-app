const readline = require('readline');
const snacks = require('./menu');
const {
  findSnackById,
  addSnackToCart,
  removeSnackFromCart,
  calculateTotal,
  getSnackNames,
  countSnacks,
  getMostExpensiveSnack
} = require('./cartFunctions');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let cart = [];

function ask(question) {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

function showMenu() {
  console.log('\n=== Snack Shop Menu ===');
  snacks.forEach((snack) => {
    console.log(`${snack.id}. ${snack.name} - KES ${snack.price}`);
  });
}

function showCart() {
  console.log('\n=== Your Cart ===');

  if (cart.length === 0) {
    console.log('Your cart is empty.');
    return;
  }

  getSnackNames(cart).forEach((name, index) => {
    console.log(`${index + 1}. ${name}`);
  });

  console.log(`Items: ${countSnacks(cart)}`);
  console.log(`Total: KES ${calculateTotal(cart)}`);

  const mostExpensiveSnack = getMostExpensiveSnack(cart);
  console.log(`Most expensive snack: ${mostExpensiveSnack.name}`);
}

async function addSnack() {
  showMenu();
  const answer = await ask('\nEnter the snack number to add: ');
  const snackId = Number(answer);
  const snack = findSnackById(snacks, snackId);

  if (!snack) {
    console.log('Sorry, that snack does not exist.');
    return;
  }

  cart = addSnackToCart(cart, snack);
  console.log(`${snack.name} was added to your cart.`);
}

async function removeSnack() {
  if (cart.length === 0) {
    console.log('\nYour cart is empty. Add a snack first.');
    return;
  }

  showCart();
  const snackName = await ask('\nEnter the snack name to remove: ');
  cart = removeSnackFromCart(cart, snackName);
  console.log(`${snackName} was removed if it was in your cart.`);
}

async function startApp() {
  console.log('Welcome to the Snack Shop Order App!');

  let running = true;

  while (running) {
    console.log('\nWhat would you like to do?');
    console.log('1. View menu');
    console.log('2. Add snack to cart');
    console.log('3. Remove snack from cart');
    console.log('4. View cart');
    console.log('5. Checkout and exit');

    const choice = await ask('\nChoose an option: ');

    if (choice === '1') {
      showMenu();
    } else if (choice === '2') {
      await addSnack();
    } else if (choice === '3') {
      await removeSnack();
    } else if (choice === '4') {
      showCart();
    } else if (choice === '5') {
      showCart();
      console.log('\nThank you for shopping with us!');
      running = false;
    } else {
      console.log('Please choose a number from 1 to 5.');
    }
  }

  rl.close();
}

startApp();
