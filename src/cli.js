// ============================================================
// cli.js — Command Line Interface (CLI) for the Snack Shop
//
// This is the ENTRY POINT of the app — the file you run to
// start the whole program. It handles:
//   • Printing menus to the terminal
//   • Asking the user questions and reading their input
//   • Calling the cart functions based on what the user picks
// ============================================================


// ------------------------------------------------------------
// IMPORTS — bring in tools and data from other files/modules
// ------------------------------------------------------------

// `readline` is a built-in Node.js module that lets us read
// input typed by the user in the terminal, one line at a time.
const readline = require('readline');

// `snacks` is the array of available snacks defined in menu.js.
// We need this list so we can show the menu and search for snacks.
const snacks = require('./menu');

// We import only the specific functions we need from cartFunctions.js.
// This is called "destructuring" — we unpack the exports object
// into individual named variables.
const {
  findSnackById,       // find a snack in the list using its id number
  addSnackToCart,      // add a snack object into the cart array
  removeSnackFromCart, // remove a snack from the cart by name
  calculateTotal,      // add up all the prices in the cart
  getSnackNames,       // get a plain list of snack names from the cart
  countSnacks,         // count how many items are in the cart
  getMostExpensiveSnack // find the priciest snack in the cart
} = require('./cartFunctions');


// ------------------------------------------------------------
// READLINE INTERFACE SETUP
// ------------------------------------------------------------
// We create a "readline interface" (rl) that connects:
//   input  → process.stdin  (what the user types in the terminal)
//   output → process.stdout (what we print to the terminal)
// Think of `rl` as the two-way channel between us and the user.
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


// ------------------------------------------------------------
// CART STATE
// ------------------------------------------------------------
// `cart` is a mutable array that holds all the snacks the user
// has added. It starts empty. We use `let` (not `const`) because
// we will reassign it every time a snack is added or removed.
let cart = [];


// ------------------------------------------------------------
// ask(question)
// ------------------------------------------------------------
// PURPOSE: Display a question in the terminal and wait for the
//          user to type an answer and press Enter.
//
// PARAMETERS:
//   question - the string to display to the user
//
// RETURNS: A Promise that resolves with the user's typed answer.
//
// HOW IT WORKS:
//   `rl.question()` is a callback-based API — it calls `resolve`
//   with the answer once the user presses Enter.
//   We wrap it in a `new Promise(...)` so that we can use
//   `await` on it in async functions, making the code read
//   top-to-bottom like normal synchronous code.
// ------------------------------------------------------------
function ask(question) {
  return new Promise((resolve) => {
    rl.question(question, resolve); // resolve is called with the user's input
  });
}


// ------------------------------------------------------------
// showMenu()
// ------------------------------------------------------------
// PURPOSE: Print the full list of available snacks to the terminal.
//
// HOW IT WORKS:
//   We loop over the `snacks` array with forEach() and print
//   each snack's id, name, and price on its own line.
//   The backtick strings (template literals) let us embed
//   variables directly inside a string using ${ }.
// ------------------------------------------------------------
function showMenu() {
  console.log('\n=== Snack Shop Menu ===');

  // Loop through every snack and print it in a readable format
  snacks.forEach((snack) => {
    console.log(`${snack.id}. ${snack.name} - KES ${snack.price}`);
  });
}


// ------------------------------------------------------------
// showCart()
// ------------------------------------------------------------
// PURPOSE: Print the current contents of the cart, the item
//          count, and the total price to the terminal.
//
// HOW IT WORKS:
//   1. If the cart is empty, we print a message and stop early
//      (this early exit is called a "guard clause").
//   2. Otherwise we use getSnackNames() to get a plain array
//      of strings, then forEach() to print each one.
//   3. Finally, we show the count and total using our helper
//      functions from cartFunctions.js.
//
//   Note: forEach() gives us both the item (name) and its
//   position (index, starting at 0). We add 1 so it displays
//   as 1, 2, 3... instead of 0, 1, 2...
// ------------------------------------------------------------
function showCart() {
  console.log('\n=== Your Cart ===');

  // Guard clause: stop here if there's nothing in the cart
  if (cart.length === 0) {
    console.log('Your cart is empty.');
    return; // exit the function early
  }

  // Print each snack name with a numbered label
  getSnackNames(cart).forEach((name, index) => {
    console.log(`${index + 1}. ${name}`);
  });

  // Print the summary line using our helper functions
  console.log(`Items: ${countSnacks(cart)}`);
  console.log(`Total: KES ${calculateTotal(cart)}`);
}


// ------------------------------------------------------------
// addSnack()   [async function]
// ------------------------------------------------------------
// PURPOSE: Show the menu, ask the user which snack they want,
//          and add it to the cart.
//
// WHY async?
//   Because we use `await ask(...)` inside — we need to pause
//   and wait for the user's keyboard input before continuing.
//   Only `async` functions can use `await`.
//
// HOW IT WORKS:
//   1. Show the menu so the user knows which numbers to pick.
//   2. Ask for a number and convert it from a string to a
//      Number with Number() — user input is always a string.
//   3. Use findSnackById() to look up the matching snack object.
//   4. If no snack was found, tell the user and exit early.
//   5. Otherwise, update `cart` by adding the snack.
// ------------------------------------------------------------
async function addSnack() {
  showMenu(); // display the available snacks first

  const answer = await ask('\nEnter the snack number to add: ');

  // User input comes in as a string like "2"; Number() converts it to 2
  const snackId = Number(answer);

  // Look for a snack in the menu array whose id matches snackId
  const snack = findSnackById(snacks, snackId);

  // If findSnackById returned undefined, the id doesn't exist
  if (!snack) {
    console.log('Sorry, that snack does not exist.');
    return; // stop here — don't try to add an undefined snack
  }

  // Reassign `cart` to a new array that includes the chosen snack
  cart = addSnackToCart(cart, snack);
  console.log(`${snack.name} was added to your cart.`);
}


// ------------------------------------------------------------
// removeSnack()   [async function]
// ------------------------------------------------------------
// PURPOSE: Show the cart, ask the user which snack name to
//          remove, and update the cart accordingly.
//
// HOW IT WORKS:
//   1. Guard clause: if the cart is already empty, there is
//      nothing to remove — inform the user and exit early.
//   2. Display the current cart so the user knows the names.
//   3. Ask for the name to remove (case-insensitive matching
//      is handled inside removeSnackFromCart).
//   4. Reassign `cart` to the filtered result.
// ------------------------------------------------------------
async function removeSnack() {
  // Guard clause: nothing to remove from an empty cart
  if (cart.length === 0) {
    console.log('\nYour cart is empty. Add a snack first.');
    return;
  }

  showCart(); // show what's currently in the cart

  const snackName = await ask('\nEnter the snack name to remove: ');

  // removeSnackFromCart returns a new array without the named snack
  cart = removeSnackFromCart(cart, snackName);
  console.log(`${snackName} was removed if it was in your cart.`);
}


// ------------------------------------------------------------
// startApp()   [async function]
// ------------------------------------------------------------
// PURPOSE: The main loop that keeps the app running until the
//          user chooses to exit (option 5).
//
// HOW IT WORKS:
//   1. We print a welcome message once.
//   2. We use a `while` loop with a `running` flag.
//      - As long as `running` is true, we keep asking the user
//        what they want to do.
//   3. We `await` the user's menu choice, then call the
//      matching function with an if/else chain.
//   4. When the user picks option 5, we set `running = false`,
//      which causes the while loop to exit.
//   5. After the loop ends, we close the readline interface
//      with rl.close() so the program can terminate cleanly.
//      (Without this, Node.js would wait forever for more input.)
// ------------------------------------------------------------
async function startApp() {
  console.log('Welcome to the Snack Shop Order App!');

  // This flag controls whether the main loop keeps running
  let running = true;

  while (running) {
    // Print the action menu every time the loop repeats
    console.log('\nWhat would you like to do?');
    console.log('1. View menu');
    console.log('2. Add snack to cart');
    console.log('3. Remove snack from cart');
    console.log('4. View cart');
    console.log('5. Checkout and exit');

    // Wait for the user to type a number and press Enter
    const choice = await ask('\nChoose an option: ');

    // Route to the right action based on the user's choice
    if (choice === '1') {
      showMenu();
    } else if (choice === '2') {
      await addSnack();        // `await` because addSnack is async
    } else if (choice === '3') {
      await removeSnack();     // `await` because removeSnack is async
    } else if (choice === '4') {
      showCart();
    } else if (choice === '5') {
      showCart();              // show a final summary before leaving
      console.log('\nThank you for shopping with us!');
      running = false;         // flip the flag → the while loop will end
    } else {
      // The user typed something that isn't 1-5
      console.log('Please choose a number from 1 to 5.');
    }
  }

  // Close the readline interface so Node.js can exit gracefully
  rl.close();
}


// ------------------------------------------------------------
// START THE APP
// ------------------------------------------------------------
// This single line kicks everything off by calling startApp().
// Because startApp() is async, it returns a Promise — but we
// don't need to do anything with it here; Node.js will keep
// running as long as the readline interface is open.
// ------------------------------------------------------------
startApp();
