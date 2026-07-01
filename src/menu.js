// ============================================================
// menu.js — The Snack Shop Product Catalogue
//
// This file defines the list of snacks that are available
// for purchase in the app. It acts as our "database" — a
// single source of truth for all product information.
//
// Each snack is a plain JavaScript OBJECT with three fields:
//   id    → a unique number used to identify the snack
//   name  → the display name shown to the user
//   price → the cost in Kenyan Shillings (KES)
// ============================================================


// ------------------------------------------------------------
// snacks
// ------------------------------------------------------------
// An ARRAY of snack objects. Square brackets [ ] create an
// array (an ordered list). Curly braces { } create an object
// (a collection of named properties, or key-value pairs).
//
// So this is: an array [ ] that contains five objects { }.
//
// Why keep this in its own file?
//   Separation of concerns — the data lives here while the
//   logic lives in cartFunctions.js and cli.js. If we want
//   to add a new snack, we only have to change THIS file.
// ------------------------------------------------------------
const snacks = [
  { id: 1, name: 'Popcorn',   price: 150 },
  { id: 2, name: 'Soda',      price: 100 },
  { id: 3, name: 'Chocolate', price: 120 },
  { id: 4, name: 'Chips',     price: 80  },
  { id: 5, name: 'Hot Dog',   price: 200 }
];


// ------------------------------------------------------------
// module.exports
// ------------------------------------------------------------
// We export the `snacks` array so that other files can import
// it using require('./menu').
//
// Any file that does:
//   const snacks = require('./menu');
// will receive this exact array.
// ------------------------------------------------------------
module.exports = snacks;