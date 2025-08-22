export const menuCategories = {
  Pizzas: {
    description: "Traditional or Thin & Crispy",
    items: [
      {
        id: 1,
        name: "Margherita",
        description: "cheese & tomato",
        prices: {
          "7in": "£5.99",
          "10in": "£7.99",
          "12in": "£9.99",
        },
      },
      {
        id: 2,
        name: "Pepperoni",
        description: "just pepperoni",
        prices: {
          "7in": "£6.99",
          "10in": "£8.99",
          "12in": "£10.99",
        },
      },
      {
        id: 3,
        name: "Hawaiian",
        description: "ham & pineapple",
        prices: {
          "7in": "£6.99",
          "10in": "£8.99",
          "12in": "£10.99",
        },
      },
      {
        id: 4,
        name: "Ferrara",
        description: "spicy pepperoni, peppers & onions",
        prices: {
          "7in": "£7.49",
          "10in": "£9.49",
          "12in": "£11.49",
        },
      },
      {
        id: 5,
        name: "Katanya",
        description: "smoky bacon, spicy beef & mushrooms",
        prices: {
          "7in": "£7.49",
          "10in": "£9.49",
          "12in": "£11.49",
        },
      },
      {
        id: 6,
        name: "Napoli",
        description: "tuna, onions & sweetcorn",
        prices: {
          "7in": "£7.49",
          "10in": "£9.49",
          "12in": "£11.49",
        },
      },
    ],
  },
  Burgers: {
    description: "All Burgers Served With Chips",
    items: [
      {
        id: 7,
        name: "Beef Burger",
        description: "",
        prices: {
          "1/4": "£6.00",
          "1/2": "£7.50",
        },
      },
      {
        id: 8,
        name: "Cheese Burger",
        description: "",
        prices: {
          "1/4": "£6.50",
          "1/2": "£8.00",
        },
      },
      {
        id: 9,
        name: "Bacon Burger",
        description: "with cheese",
        prices: {
          "1/4": "£6.50",
          "1/2": "£8.00",
        },
      },
      {
        id: 10,
        name: "Vegetarian",
        description: "with lettuce & mayo",
        prices: {
          "1/4": "£6.50",
          "1/2": "£8.00",
        },
      },
      {
        id: 11,
        name: "Deli Burger",
        description: "with lettuce, onions, gherkin & burger sauce",
        prices: {
          "1/4": "£6.50",
          "1/2": "£8.00",
        },
      },
      {
        id: 12,
        name: "Chicken Burger",
        description: "with lettuce & mayo",
        prices: {
          "1/4": "£6.50",
          "1/2": "£8.00",
        },
      },
    ],
  },
  Kebabs: {
    description: "All Served With Salad & Choice of Sauce",
    items: [
      {
        id: 13,
        name: "Chicken Shish Kebab",
        description: "with marinated chicken & pitta",
        price: "£10.00",
      },
      {
        id: 14,
        name: "Doner Kebab",
        description: "with lamb doner & pitta",
        price: "£10.00",
      },
      {
        id: 15,
        name: "Mixed Kebab",
        description: "with chicken shish, doner & pitta",
        price: "£10.50",
      },
    ],
  },
  Wraps: {
    description: "All Served With Salad & Choice of Sauce",
    items: [
      {
        id: 16,
        name: "Chicken Wrap",
        description: "with chicken strips & mayo",
        price: "£6.00",
      },
      {
        id: 17,
        name: "Mix Kebab Wrap",
        description: "with chicken shissh & lamb doner",
        price: "£6.00",
      },
      {
        id: 18,
        name: "Mexican Wrap",
        description: "with chilli sauce & cheese",
        price: "£6.00",
      },
      {
        id: 19,
        name: "BBQ Chicken Wrap",
        description: "with bbq chicken & bacon strips",
        price: "£6.00",
      },
      {
        id: 20,
        name: "Sweet Chilli Chicken Strip Wrap",
        description: "",
        price: "£6.00",
      },
      {
        id: 21,
        name: "Peri Peri Chicken Strip Wrap",
        description: "",
        price: "£6.00",
      },
    ],
  },
  Sides: {
    description: "",
    items: [
      {
        id: 22,
        name: "Chips",
        description: "(paprika available)",
        price: "£3.00",
      },
      {
        id: 23,
        name: "Onion Rings",
        description: "(10)",
        price: "£3.60",
      },
      {
        id: 24,
        name: "Garlic Mushrooms",
        description: "fresh",
        price: "£3.60",
      },
      {
        id: 25,
        name: "Mozzarella Sticks",
        description: "(6) (breaded)",
        price: "£4.99",
      },
      {
        id: 26,
        name: "Coleslaw",
        description: "(home made)",
        price: "£3.00",
      },
      {
        id: 27,
        name: "Spicy Chicken Wings",
        description: "(6)",
        price: "£6.00",
      },
      {
        id: 28,
        name: "Chicken Nuggets",
        description: "(8)",
        price: "£6.00",
      },
      {
        id: 29,
        name: "Side Salad",
        description: "",
        price: "£3.00",
      },
      {
        id: 30,
        name: "Feta Salad",
        description: "",
        price: "£3.00",
      },
    ],
  },
  Drinks: {
    description: "",
    items: [
      {
        id: 31,
        name: "7-UP",
        description: "(can)",
        price: "£1.20",
      },
      {
        id: 32,
        name: "Dr Pepper",
        description: "(can)",
        price: "£1.20",
      },
      {
        id: 33,
        name: "Diet Coke",
        description: "(can)",
        price: "£1.20",
      },
      {
        id: 34,
        name: "CocaCola",
        description: "(can)",
        price: "£1.20",
      },
      {
        id: 35,
        name: "Tango Orange",
        description: "(can)",
        price: "£1.20",
      },
      {
        id: 36,
        name: "Pepsi Max",
        description: "(can)",
        price: "£1.20",
      },
      {
        id: 37,
        name: "7-UP",
        description: "(2L Bottle)",
        price: "£3.00",
      },
      {
        id: 38,
        name: "Pepsi",
        description: "(2L Bottle)",
        price: "£3.00",
      },
      {
        id: 39,
        name: "Tango Orange",
        description: "(2L Bottle)",
        price: "£3.00",
      },
      {
        id: 40,
        name: "Pepsi Max",
        description: "(2L Bottle)",
        price: "£3.00",
      },
    ],
  },
};
