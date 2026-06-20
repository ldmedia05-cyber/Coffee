// ============================================================
//  MENU / PRODUCTS  —  edit your drinks here
// ============================================================
// Each drink has:
//   name  : the drink name shown on the card
//   price : a string like "$4.50" (keep the dollar sign)
//   note  : a short description under the name
//   img   : path to the image in /public/images
//
// To add a drink: copy one { ... } block, paste it, and edit.
// To remove a drink: delete its { ... } block.
// To change an image: drop a new file in public/images and
// update the img path below.
// ------------------------------------------------------------

export const drinks = [
  {
    name: "Cortado",
    price: "$4.50",
    note: "Equal parts espresso & steamed milk.",
    img: "/images/menu-cortado.jpg",
  },
  {
    name: "Pour Over",
    price: "$5.00",
    note: "Single origin, brewed to order.",
    img: "/images/menu-pour-over.jpg",
  },
  {
    name: "Flat White",
    price: "$4.75",
    note: "Velvet microfoam, double ristretto.",
    img: "/images/menu-flat-white.jpg",
  },
  {
    name: "Espresso",
    price: "$3.50",
    note: "Our seasonal house blend.",
    img: "/images/menu-espresso.jpg",
  },
  {
    name: "Iced Latte",
    price: "$5.25",
    note: "Slow-steeped, never bitter.",
    img: "/images/menu-iced-latte.jpg",
  },
  {
    name: "Cappuccino",
    price: "$4.50",
    note: "Dry foam, dusted with cacao.",
    img: "/images/menu-cappuccino.jpg",
  },
];
