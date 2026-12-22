
var CATEGORIES = [
 {
  "id": 1,
  "name": "Vegetables",
  "icon": "Carrot.jpg"
 },
 {
  "id": 2,
  "name": "Fruits",
  "icon": "Apple.jpg"
 },
 {
  "id": 3,
  "name": "Dairy & Eggs",
  "icon": "Milk.jpg"
 },
 {
  "id": 4,
  "name": "Meat & Fish",
  "icon": "Chicken.jpg"
 },
 {
  "id": 5,
  "name": "Rice, Dal & Spices",
  "icon": "Miniket-Rice.jpg"
 },
 {
  "id": 6,
  "name": "Bakery & Cooking Sauces",
  "icon": "Bread.jpg"
 }
];

var PRODUCTS = [
 {"id": 1, "cat": 1, "name": "Potato", "unit": "1 kg", "price": 45, "image": "Potato.jpg"},
 {"id": 2, "cat": 1, "name": "Onion", "unit": "1 kg", "price": 70, "image": "Onion.jpg"},
 {"id": 3, "cat": 1, "name": "Tomato", "unit": "500 g", "price": 40, "image": "Tomato.jpg"},
 {"id": 4, "cat": 1, "name": "Carrot", "unit": "500 g", "price": 45, "image": "Carrot.jpg"},
 {"id": 5, "cat": 1, "name": "Green Chili", "unit": "100 g", "price": 20, "image": "Green-Chili.jpg"},
 {"id": 6, "cat": 1, "name": "Garlic", "unit": "250 g", "price": 60, "image": "Garlic.jpg"},
 {"id": 7, "cat": 1, "name": "Ginger", "unit": "250 g", "price": 50, "image": "Ginger.jpg"},
 {"id": 8, "cat": 1, "name": "Cabbage", "unit": "1 piece", "price": 50, "image": "Cabbage.jpg"},
 {"id": 9, "cat": 1, "name": "Capsicum", "unit": "250 g", "price": 50, "image": "Capsicum.jpg"},
 {"id": 10, "cat": 2, "name": "Banana", "unit": "1 dozen", "price": 80, "image": "Banana.jpg"},
 {"id": 11, "cat": 2, "name": "Apple", "unit": "500 g", "price": 150, "image": "Apple.jpg"},
 {"id": 12, "cat": 2, "name": "Orange", "unit": "500 g", "price": 120, "image": "Orange.jpg"},
 {"id": 13, "cat": 2, "name": "Grapes", "unit": "500 g", "price": 200, "image": "Grapes.jpg"},
 {"id": 14, "cat": 2, "name": "Lemon", "unit": "4 pieces", "price": 30, "image": "Lemon.jpg"},
 {"id": 15, "cat": 3, "name": "Egg", "unit": "1 dozen", "price": 140, "image": "Egg.jpg"},
 {"id": 16, "cat": 3, "name": "Milk", "unit": "1 liter", "price": 95, "image": "Milk.jpg"},
 {"id": 17, "cat": 3, "name": "Butter", "unit": "100 g", "price": 110, "image": "Butter.jpg"},
 {"id": 18, "cat": 3, "name": "Cheese Slice", "unit": "200 g", "price": 260, "image": "Cheese-Slice.jpg"},
 {"id": 19, "cat": 3, "name": "Yogurt", "unit": "500 g", "price": 90, "image": "Yogurt.jpg"},
 {"id": 20, "cat": 4, "name": "Chicken", "unit": "1 kg", "price": 220, "image": "Chicken.jpg"},
 {"id": 21, "cat": 4, "name": "Rui Fish", "unit": "1 kg", "price": 380, "image": "Rui-Fish.jpg"},
 {"id": 22, "cat": 4, "name": "Shrimp", "unit": "250 g", "price": 300, "image": "Shrimp.jpg"},
 {"id": 23, "cat": 5, "name": "Miniket Rice", "unit": "1 kg", "price": 80, "image": "Miniket-Rice.jpg"},
 {"id": 24, "cat": 5, "name": "Masoor Dal", "unit": "500 g", "price": 80, "image": "Masoor-Dal.jpg"},
 {"id": 25, "cat": 5, "name": "Moong Dal", "unit": "500 g", "price": 90, "image": "Moong-Dal.jpg"},
 {"id": 26, "cat": 5, "name": "Soybean Oil", "unit": "1 liter", "price": 180, "image": "Soybean-Oil.jpg"},
 {"id": 27, "cat": 5, "name": "Salt", "unit": "1 kg", "price": 45, "image": "Salt.jpg"},
 {"id": 28, "cat": 5, "name": "Turmeric Powder", "unit": "100 g", "price": 45, "image": "Turmeric-Powder.jpg"},
 {"id": 29, "cat": 5, "name": "Chili Powder", "unit": "100 g", "price": 55, "image": "Chili-Powder.jpg"},
 {"id": 30, "cat": 5, "name": "Cumin Powder", "unit": "50 g", "price": 40, "image": "Cumin-Powder.jpg"},
 {"id": 31, "cat": 5, "name": "Sugar", "unit": "1 kg", "price": 130, "image": "Sugar.jpg"},
 {"id": 32, "cat": 6, "name": "Bread", "unit": "1 loaf", "price": 60, "image": "Bread.jpg"},
 {"id": 33, "cat": 6, "name": "Noodles", "unit": "400 g", "price": 75, "image": "Noodles.jpg"},
 {"id": 34, "cat": 6, "name": "Soy Sauce", "unit": "200 ml", "price": 60, "image": "Soy-Sauce.jpg"},
 {"id": 35, "cat": 6, "name": "Black Pepper", "unit": "50 g", "price": 70, "image": "Black-Pepper.jpg"}
];


var RECIPES = [
{"id": 1, "title": "Egg Fried Rice", "desc": "A quick, filling dinner with rice, egg and crunchy carrot.", "time": 20, "servings": 2, "level": "Easy", "steps": ["Boil the rice and let it cool for a few minutes.", "Beat the eggs, scramble them in a little oil and keep aside.", "Fry chopped onion and carrot until soft.", "Add the rice, eggs, soy sauce, salt and pepper. Mix on high heat for 3 minutes."], "image": "Egg-Fried-Rice.jpg", "ings": [{"pid": 23, "amount": "1 cup", "qty": 1}, {"pid": 15, "amount": "2 eggs", "qty": 1}, {"pid": 4, "amount": "1 small, chopped", "qty": 1}, {"pid": 2, "amount": "1 medium, chopped", "qty": 1}, {"pid": 34, "amount": "1 tablespoon", "qty": 1}, {"pid": 26, "amount": "2 tablespoons", "qty": 1}, {"pid": 27, "amount": "1 teaspoon", "qty": 1}, {"pid": 35, "amount": "a pinch", "qty": 1}]},

{"id": 2, "title": "Vegetable Khichuri", "desc": "One-pot comfort meal, especially good on a rainy day.", "time": 35, "servings": 4, "level": "Easy", "steps": ["Wash the rice and moong dal together.", "Fry onion in oil, then add turmeric, salt and the chopped vegetables.", "Add the rice and dal and stir for 2 minutes.", "Add 5 cups of hot water and green chili. Cook on low heat until soft and thick."], "image": "Vegetable-Khichuri.jpg", "ings": [{"pid": 23, "amount": "1 cup", "qty": 1}, {"pid": 25, "amount": "1/2 cup", "qty": 1}, {"pid": 1, "amount": "1 medium, cubed", "qty": 1}, {"pid": 4, "amount": "1 small, cubed", "qty": 1}, {"pid": 3, "amount": "1 medium, chopped", "qty": 1}, {"pid": 2, "amount": "1 medium, sliced", "qty": 1}, {"pid": 28, "amount": "1 teaspoon", "qty": 1}, {"pid": 26, "amount": "3 tablespoons", "qty": 1}, {"pid": 27, "amount": "2 teaspoons", "qty": 1}, {"pid": 5, "amount": "3 pieces", "qty": 1}]},

{"id": 3, "title": "Chicken Curry with Rice", "desc": "Everyday home-style chicken curry served with plain rice.", "time": 45, "servings": 4, "level": "Medium", "steps": ["Wash and cut the chicken. Mix with turmeric, chili powder and salt.", "Fry onion, garlic and ginger in oil until golden.", "Add tomato, cumin powder and the chicken. Cook for 10 minutes, stirring.", "Add 1 cup of water, cover and cook for 20 minutes. Serve with boiled rice."], "image": "Chicken-Curry-with-Rice.jpg", "ings": [{"pid": 20, "amount": "1 kg", "qty": 1}, {"pid": 2, "amount": "2 large, sliced", "qty": 1}, {"pid": 6, "amount": "6 cloves", "qty": 1}, {"pid": 7, "amount": "1 inch piece", "qty": 1}, {"pid": 3, "amount": "2 medium", "qty": 1}, {"pid": 28, "amount": "1 teaspoon", "qty": 1}, {"pid": 29, "amount": "1 teaspoon", "qty": 1}, {"pid": 30, "amount": "1 teaspoon", "qty": 1}, {"pid": 26, "amount": "1/4 cup", "qty": 1}, {"pid": 27, "amount": "2 teaspoons", "qty": 1}, {"pid": 23, "amount": "2 cups", "qty": 1}]},

{"id": 4, "title": "Masoor Dal", "desc": "Simple red lentil dal with a garlic and onion tarka.", "time": 25, "servings": 4, "level": "Easy", "steps": ["Wash the dal and boil it with turmeric, salt and 4 cups of water until soft.", "Mash it lightly with a spoon.", "Fry sliced onion, garlic and green chili in oil until brown.", "Pour this over the dal and mix well."], "image": "Masoor-Dal.jpg", "ings": [{"pid": 24, "amount": "1 cup", "qty": 1}, {"pid": 2, "amount": "1 medium, sliced", "qty": 1}, {"pid": 6, "amount": "4 cloves", "qty": 1}, {"pid": 5, "amount": "2 pieces", "qty": 1}, {"pid": 28, "amount": "1/2 teaspoon", "qty": 1}, {"pid": 26, "amount": "2 tablespoons", "qty": 1}, {"pid": 27, "amount": "1 teaspoon", "qty": 1}]},

{"id": 5, "title": "Aloo Bhaji", "desc": "Fast potato fry, goes with rice, dal or roti.", "time": 15, "servings": 2, "level": "Easy", "steps": ["Peel the potatoes and cut into thin slices.", "Heat oil and fry onion and green chili for 1 minute.", "Add the potato, turmeric and salt.", "Cover and cook on low heat for 10 minutes, stirring now and then."], "image": "Aloo-Bhaji.jpg", "ings": [{"pid": 1, "amount": "3 medium", "qty": 1}, {"pid": 2, "amount": "1 medium, sliced", "qty": 1}, {"pid": 5, "amount": "2 pieces", "qty": 1}, {"pid": 28, "amount": "1/2 teaspoon", "qty": 1}, {"pid": 26, "amount": "2 tablespoons", "qty": 1}, {"pid": 27, "amount": "1 teaspoon", "qty": 1}]},

{"id": 6, "title": "Egg Curry", "desc": "Boiled eggs and potato in a light spicy gravy.", "time": 30, "servings": 3, "level": "Easy", "steps": ["Boil the eggs, peel them and make small cuts on them.", "Fry the eggs and potato pieces lightly in oil.", "In the same oil, cook onion, tomato, turmeric and chili powder into a thick masala.", "Add water, the eggs and potato. Simmer for 10 minutes."], "image": "Egg-Curry.jpg", "ings": [{"pid": 15, "amount": "4 eggs", "qty": 1}, {"pid": 1, "amount": "2 medium, cut in half", "qty": 1}, {"pid": 2, "amount": "1 large, chopped", "qty": 1}, {"pid": 3, "amount": "1 medium", "qty": 1}, {"pid": 28, "amount": "1/2 teaspoon", "qty": 1}, {"pid": 29, "amount": "1 teaspoon", "qty": 1}, {"pid": 26, "amount": "3 tablespoons", "qty": 1}, {"pid": 27, "amount": "1 teaspoon", "qty": 1}]},

{"id": 7, "title": "Vegetable Chowmein", "desc": "Street-style fried noodles with cabbage, carrot and capsicum.", "time": 25, "servings": 2, "level": "Easy", "steps": ["Boil the noodles, drain and rinse with cold water.", "Heat oil and fry onion, then add carrot, cabbage and capsicum.", "Add the noodles, soy sauce, salt and pepper.", "Toss on high heat for 3 minutes and serve hot."], "image": "Vegetable-Chowmein.jpg", "ings": [{"pid": 33, "amount": "1 packet", "qty": 1}, {"pid": 8, "amount": "1 cup, shredded", "qty": 1}, {"pid": 4, "amount": "1 small, sliced", "qty": 1}, {"pid": 9, "amount": "1 medium", "qty": 1}, {"pid": 2, "amount": "1 medium", "qty": 1}, {"pid": 34, "amount": "2 tablespoons", "qty": 1}, {"pid": 26, "amount": "3 tablespoons", "qty": 1}, {"pid": 35, "amount": "1/2 teaspoon", "qty": 1}, {"pid": 27, "amount": "1/2 teaspoon", "qty": 1}]},

{"id": 8, "title": "Rui Fish Curry", "desc": "Classic Bengali fish curry with onion and tomato.", "time": 40, "servings": 4, "level": "Medium", "steps": ["Wash the fish pieces and rub with turmeric and salt.", "Fry the fish lightly in hot oil and keep aside.", "Cook onion, garlic, ginger and tomato with chili powder to make the masala.", "Add water and the fish with green chili. Simmer for 10 minutes."], "image": "Rui-Fish-Curry.jpg", "ings": [{"pid": 21, "amount": "1 kg, cut in pieces", "qty": 1}, {"pid": 2, "amount": "2 medium", "qty": 1}, {"pid": 6, "amount": "5 cloves", "qty": 1}, {"pid": 7, "amount": "1 inch piece", "qty": 1}, {"pid": 3, "amount": "1 medium", "qty": 1}, {"pid": 28, "amount": "1 teaspoon", "qty": 1}, {"pid": 29, "amount": "1 teaspoon", "qty": 1}, {"pid": 26, "amount": "1/2 cup", "qty": 1}, {"pid": 27, "amount": "2 teaspoons", "qty": 1}, {"pid": 5, "amount": "4 pieces", "qty": 1}]},

{"id": 9, "title": "Cheese Omelette Toast", "desc": "Breakfast in ten minutes.", "time": 10, "servings": 1, "level": "Easy", "steps": ["Beat the eggs with salt, pepper, chopped onion and green chili.", "Melt butter in a pan and make the omelette.", "Place a cheese slice on top and fold.", "Toast the bread with a little butter and serve with the omelette."], "image": "Cheese-Omelette-Toast.jpg", "ings": [{"pid": 15, "amount": "2 eggs", "qty": 1}, {"pid": 32, "amount": "2 slices", "qty": 1}, {"pid": 18, "amount": "1 slice", "qty": 1}, {"pid": 17, "amount": "1 tablespoon", "qty": 1}, {"pid": 2, "amount": "1 small", "qty": 1}, {"pid": 5, "amount": "1 piece", "qty": 1}, {"pid": 27, "amount": "a pinch", "qty": 1}, {"pid": 35, "amount": "a pinch", "qty": 1}]},

{"id": 10, "title": "Mixed Fruit Salad", "desc": "Fresh fruit salad with lemon and a little sugar.", "time": 10, "servings": 3, "level": "Easy", "steps": ["Wash and cut the apple, banana and orange into small pieces.", "Cut the grapes in half.", "Mix everything in a bowl with lemon juice and sugar.", "Keep in the fridge for 15 minutes before serving."], "image": "Mixed-Fruit-Salad.jpg", "ings": [{"pid": 11, "amount": "1 medium", "qty": 1}, {"pid": 10, "amount": "2 pieces", "qty": 1}, {"pid": 12, "amount": "1 piece", "qty": 1}, {"pid": 13, "amount": "1 cup", "qty": 1}, {"pid": 14, "amount": "1 piece, juice only", "qty": 1}, {"pid": 31, "amount": "1 tablespoon", "qty": 1}]},

{"id": 11, "title": "Banana Milkshake", "desc": "Cold and creamy, only three ingredients.", "time": 5, "servings": 2, "level": "Easy", "steps": ["Peel and slice the bananas.", "Put bananas, cold milk and sugar in a blender.", "Blend for 1 minute until smooth.", "Pour into glasses and serve cold."], "image": "Banana-Milkshake.jpg", "ings": [{"pid": 10, "amount": "2 ripe bananas", "qty": 1}, {"pid": 16, "amount": "2 cups", "qty": 1}, {"pid": 31, "amount": "2 tablespoons", "qty": 1}]},

{"id": 12, "title": "Tomato Soup", "desc": "Warm tomato soup with bread on the side.", "time": 25, "servings": 2, "level": "Easy", "steps": ["Cut the tomato, onion and carrot into pieces and garlic roughly.", "Boil them with 3 cups of water for 15 minutes.", "Blend and strain the mixture.", "Heat again with butter, salt and pepper. Serve with toasted bread."], "image": "Tomato-Soup.jpg", "ings": [{"pid": 3, "amount": "4 medium", "qty": 1}, {"pid": 2, "amount": "1 small", "qty": 1}, {"pid": 4, "amount": "1 small", "qty": 1}, {"pid": 6, "amount": "2 cloves", "qty": 1}, {"pid": 17, "amount": "1 tablespoon", "qty": 1}, {"pid": 27, "amount": "1 teaspoon", "qty": 1}, {"pid": 35, "amount": "1/2 teaspoon", "qty": 1}, {"pid": 32, "amount": "2 slices", "qty": 1}]}
];

