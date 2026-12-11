
export type MenuItem = {
  name: string;
  price: string;
  category: string;
  description?: string;
};

export const menuCategories = [
  "Soups",
  "Appetizers",
  "Salads",
  "Main Courses",
  "Pasta",
  "Sandwiches",
  "Burgers",
  "Sides",
  "Iced Beverages",
  "Hot Beverages",
  "Mocktails",
  "Frappes",
  "Desserts",
  "Fine Teas",
] as const;

export const menuItems: MenuItem[] = [
  // SOUPS
  {
    name: "Roasted Pumpkin & Almond",
    price: "₹229",
    category: "Soups",
  },
  {
    name: "Chicken Manchow",
    price: "₹249",
    category: "Soups",
  },
  {
    name: "Zuppa Di Fungi",
    price: "₹379",
    category: "Soups",
  },

  // APPETIZERS
  {
    name: "Dynamite Shrimps",
    price: "₹389",
    category: "Appetizers",
  },
  {
    name: "Mac N Cheese",
    price: "₹279",
    category: "Appetizers",
  },
  {
    name: "Mac N Cheese Chicken",
    price: "₹399",
    category: "Appetizers",
  },
  {
    name: "Schezwan Chicken Wings",
    price: "₹289",
    category: "Appetizers",
  },
  {
    name: "Chicken Tender With Cabbage Slaw",
    price: "₹249",
    category: "Appetizers",
  },
  {
    name: "Spin Dip With Nachos",
    price: "₹299",
    category: "Appetizers",
  },

  // SALADS
  {
    name: "The Greek",
    price: "₹399",
    category: "Salads",
  },
  {
    name: "Muse & Art Green",
    price: "₹429",
    category: "Salads",
  },
  {
    name: "Chicken Caesar Salad",
    price: "₹429",
    category: "Salads",
  },

  // MAIN COURSES
  {
    name: "Beef Tenderloin With Pepper Corn Sauce",
    price: "₹899",
    category: "Main Courses",
  },
  {
    name: "Chicken Piccata",
    price: "₹499",
    category: "Main Courses",
  },
  {
    name: "Chicken Parmigiana",
    price: "₹529",
    category: "Main Courses",
  },
  {
    name: "Chicken Ala King With French Fries",
    price: "₹409",
    category: "Main Courses",
  },
  {
    name: "Beef Stroganoff With Mashed Potato",
    price: "₹469",
    category: "Main Courses",
  },
  {
    name: "Thai Green Chicken Curry With Jasmine Rice",
    price: "₹479",
    category: "Main Courses",
  },

  // PASTA
  {
    name: "Penne All Arrabbiata Di Pollo",
    price: "₹389",
    category: "Pasta",
  },
  {
    name: "Spaghetti Porcini Chicken",
    price: "₹499",
    category: "Pasta",
  },
  {
    name: "Spaghetti Aglio E Olio Gamberi",
    price: "₹419",
    category: "Pasta",
  },
  {
    name: "Spaghetti Bolognese",
    price: "₹569",
    category: "Pasta",
  },

  // SANDWICHES
  {
    name: "Peri Peri Chicken Sandwich With Fries",
    price: "₹369",
    category: "Sandwiches",
  },
  {
    name: "Triple Crust Cheese Sandwich",
    price: "₹299",
    category: "Sandwiches",
  },
  {
    name: "Spicy Grilled Veg Cheese Sandwich",
    price: "₹379",
    category: "Sandwiches",
  },

  // BURGERS
  {
    name: "Schezwan Fried Chicken Burger",
    price: "₹499",
    category: "Burgers",
  },
  {
    name: "Smashed Beef Burger (2 Patty)",
    price: "₹499",
    category: "Burgers",
  },

  // SIDES
  {
    name: "French Fries With Sweet Chilli Dip",
    price: "₹219",
    category: "Sides",
  },
  {
    name: "Marry Me Mash",
    price: "₹210",
    category: "Sides",
  },
  {
    name: "Grilled Vegetables",
    price: "₹210",
    category: "Sides",
  },
  {
    name: "Add Chicken",
    price: "₹99",
    category: "Sides",
  },
  {
    name: "Spicy Cheese Potato Shots",
    price: "₹249",
    category: "Sides",
  },
  {
    name: "Kung Fu Fries With Schezwan Dip",
    price: "₹209",
    category: "Sides",
  },
  {
    name: "Water 500ml",
    price: "₹10",
    category: "Sides",
  },

  // ICED BEVERAGES
  {
    name: "Iced Cappuccino",
    price: "₹249",
    category: "Iced Beverages",
  },
  {
    name: "Iced Mocha",
    price: "₹239",
    category: "Iced Beverages",
  },
  {
    name: "Iced Latte",
    price: "₹190",
    category: "Iced Beverages",
  },
  {
    name: "Iced Spanish Latte",
    price: "₹269",
    category: "Iced Beverages",
  },
  {
    name: "Iced Americano",
    price: "₹169",
    category: "Iced Beverages",
  },
  {
    name: "Peach Ice Tea",
    price: "₹179",
    category: "Iced Beverages",
  },
  {
    name: "Mango Ice Tea",
    price: "₹179",
    category: "Iced Beverages",
  },

  // HOT BEVERAGES
  {
    name: "Espresso",
    price: "₹110 / ₹170",
    category: "Hot Beverages",
  },
  {
    name: "Cappuccino",
    price: "₹190 / ₹210",
    category: "Hot Beverages",
  },
  {
    name: "Spanish Latte",
    price: "₹210 / ₹239",
    category: "Hot Beverages",
  },
  {
    name: "Americano",
    price: "₹90 / ₹129",
    category: "Hot Beverages",
  },
  {
    name: "Flat White",
    price: "₹179 / ₹219",
    category: "Hot Beverages",
  },
  {
    name: "Cafe Latte",
    price: "₹180 / ₹210",
    category: "Hot Beverages",
  },
  {
    name: "Cafe Mocha",
    price: "₹210 / ₹249",
    category: "Hot Beverages",
  },
  {
    name: "Cafe Caramella",
    price: "₹249",
    category: "Hot Beverages",
  },
  {
    name: "Irish Coffee",
    price: "₹219",
    category: "Hot Beverages",
  },
  {
    name: "Belgium Hot Chocolate",
    price: "₹299 / ₹399",
    category: "Hot Beverages",
  },
  {
    name: "Belgium White Chocolate",
    price: "₹399",
    category: "Hot Beverages",
  },
  {
    name: "Muse & Art Affogato",
    price: "₹249",
    category: "Hot Beverages",
  },

  // MOCKTAILS
  {
    name: "Pina Colada",
    price: "₹329",
    category: "Mocktails",
  },
  {
    name: "Rainbow Paradise",
    price: "₹219",
    category: "Mocktails",
  },
  {
    name: "Blue Lagoon",
    price: "₹190",
    category: "Mocktails",
  },
  {
    name: "Cloudy Blue",
    price: "₹229",
    category: "Mocktails",
  },
  {
    name: "Frozen Strawberry Margarita",
    price: "₹269",
    category: "Mocktails",
  },
  {
    name: "Strawberry Mojito",
    price: "₹249",
    category: "Mocktails",
  },
  {
    name: "Shirley Temple",
    price: "₹269",
    category: "Mocktails",
  },

  // FRAPPES
  {
    name: "Dates Delight",
    price: "₹249",
    category: "Frappes",
  },
  {
    name: "Strawberry Banana Mix",
    price: "₹269",
    category: "Frappes",
  },
  {
    name: "White Chocolate",
    price: "₹289",
    category: "Frappes",
  },
  {
    name: "Pistachio Frappe",
    price: "₹289",
    category: "Frappes",
  },
  {
    name: "Avocado Honey",
    price: "₹289",
    category: "Frappes",
  },

  // DESSERTS
  {
    name: "Lotus French Toast",
    price: "₹429",
    category: "Desserts",
  },
  {
    name: "Tiramisu",
    price: "₹419",
    category: "Desserts",
  },

  // FINE TEAS
  {
    name: "Chamomile",
    price: "₹99",
    category: "Fine Teas",
  },
  {
    name: "Earl Grey",
    price: "₹79",
    category: "Fine Teas",
  },
  {
    name: "Jasmine",
    price: "₹79",
    category: "Fine Teas",
  },
  {
    name: "Mint",
    price: "₹79",
    category: "Fine Teas",
  },
  {
    name: "Green Tea",
    price: "₹79",
    category: "Fine Teas",
  },
  {
    name: "English Breakfast Tea",
    price: "₹89",
    category: "Fine Teas",
  },
];
