// Recipe data with ingredients, instructions, and other details
const recipes = [
    {
        id: 1,
        name: "Pasta Carbonara",
        description: "A classic Italian pasta dish with creamy egg sauce, pancetta and cheese. Simple yet delicious!",
        image: "images/pasta-carbonara.jpg",
        defaultServings: 2,
        prepTime: "15 minutes",
        cookTime: "15 minutes",
        difficulty: "Medium",
        ingredients: [
            { name: "Spaghetti", quantity: 200, unit: "g" },
            { name: "Pancetta or Bacon", quantity: 100, unit: "g" },
            { name: "Eggs", quantity: 2, unit: "" },
            { name: "Parmesan Cheese", quantity: 50, unit: "g" },
            { name: "Black Pepper", quantity: 1, unit: "tsp" },
            { name: "Salt", quantity: 1, unit: "tsp" },
            { name: "Garlic", quantity: 2, unit: "cloves" }
        ],
        instructions: [
            "Bring a large pot of salted water to boil and cook the spaghetti according to package instructions until al dente.",
            "While the pasta is cooking, heat a large skillet over medium heat. Add the diced pancetta or bacon and cook until crispy.",
            "In a bowl, whisk together the eggs, grated parmesan cheese, and a generous amount of black pepper.",
            "When the pasta is done, reserve 1/2 cup of pasta water, then drain the pasta.",
            "Working quickly, add the hot pasta to the skillet with the pancetta. Remove from heat.",
            "Pour the egg and cheese mixture over the pasta, stirring quickly to coat the pasta in the sauce. The residual heat will cook the eggs without scrambling them.",
            "If the sauce is too thick, add a splash of the reserved pasta water to achieve a creamy consistency.",
            "Serve immediately with extra grated parmesan and black pepper on top."
        ],
        tags: ["pasta", "italian", "dinner", "quick"]
    },
    {
        id: 2,
        name: "Paneer Butter Masala",
        description: "A rich and creamy North Indian curry made with paneer cheese cubes in a tomato-based sauce, flavored with aromatic spices.",
        image: "images/paneer-butter-masala.jpg",
        defaultServings: 2,
        prepTime: "20 minutes",
        cookTime: "30 minutes",
        difficulty: "Medium",
        ingredients: [
            { name: "Paneer", quantity: 250, unit: "g" },
            { name: "Butter", quantity: 2, unit: "tbsp" },
            { name: "Oil", quantity: 1, unit: "tbsp" },
            { name: "Onion", quantity: 1, unit: "medium" },
            { name: "Tomatoes", quantity: 3, unit: "medium" },
            { name: "Ginger-Garlic Paste", quantity: 1, unit: "tbsp" },
            { name: "Green Chili", quantity: 1, unit: "" },
            { name: "Red Chili Powder", quantity: 1, unit: "tsp" },
            { name: "Turmeric Powder", quantity: 0.5, unit: "tsp" },
            { name: "Garam Masala", quantity: 1, unit: "tsp" },
            { name: "Cream", quantity: 4, unit: "tbsp" },
            { name: "Kasuri Methi (Dried Fenugreek Leaves)", quantity: 1, unit: "tsp" },
            { name: "Salt", quantity: 1, unit: "tsp" }
        ],
        instructions: [
            "Cut paneer into 1-inch cubes. Soak in warm water for 10 minutes to soften (optional).",
            "Heat 1 tbsp butter and oil in a pan. Add chopped onions and sauté until golden brown.",
            "Add ginger-garlic paste and chopped green chili. Sauté for 1-2 minutes until the raw smell disappears.",
            "Add chopped tomatoes and cook until they become soft and mushy.",
            "Let the mixture cool, then blend it into a smooth paste.",
            "In the same pan, heat the remaining butter. Add the tomato-onion paste back to the pan.",
            "Add turmeric powder, red chili powder, and salt. Cook for 2-3 minutes.",
            "Add 1/2 cup water and bring to a simmer. Cook for 5 minutes until the gravy thickens.",
            "Add paneer cubes, garam masala, and cream. Mix gently and simmer for 5 minutes.",
            "Crush the kasuri methi between your palms and sprinkle over the curry. Mix well.",
            "Garnish with a swirl of cream and serve hot with naan or rice."
        ],
        tags: ["indian", "vegetarian", "curry", "spicy"]
    },
    {
        id: 3,
        name: "Chocolate Cake",
        description: "A moist and rich chocolate cake that's perfect for any occasion. Easy to make and absolutely delicious!",
        image: "images/chocolate-cake.jpg",
        defaultServings: 8,
        prepTime: "20 minutes",
        cookTime: "35 minutes",
        difficulty: "Easy",
        ingredients: [
            { name: "All-Purpose Flour", quantity: 2, unit: "cups" },
            { name: "Granulated Sugar", quantity: 2, unit: "cups" },
            { name: "Unsweetened Cocoa Powder", quantity: 0.75, unit: "cup" },
            { name: "Baking Powder", quantity: 2, unit: "tsp" },
            { name: "Baking Soda", quantity: 1.5, unit: "tsp" },
            { name: "Salt", quantity: 1, unit: "tsp" },
            { name: "Eggs", quantity: 2, unit: "large" },
            { name: "Milk", quantity: 1, unit: "cup" },
            { name: "Vegetable Oil", quantity: 0.5, unit: "cup" },
            { name: "Vanilla Extract", quantity: 2, unit: "tsp" },
            { name: "Boiling Water", quantity: 1, unit: "cup" }
        ],
        instructions: [
            "Preheat oven to 350°F (175°C). Grease and flour two 9-inch round cake pans.",
            "In a large bowl, whisk together flour, sugar, cocoa powder, baking powder, baking soda, and salt.",
            "Add eggs, milk, oil, and vanilla extract. Beat with an electric mixer on medium speed for about 2 minutes.",
            "Stir in boiling water. The batter will be thin, but that's normal.",
            "Pour the batter evenly into the prepared pans.",
            "Bake for 30-35 minutes, or until a toothpick inserted into the center comes out clean.",
            "Allow cakes to cool in the pans for 10 minutes, then remove from pans and cool completely on wire racks.",
            "Once cooled, frost with your favorite chocolate frosting."
        ],
        tags: ["dessert", "chocolate", "cake", "baking"]
    },
    {
        id: 4,
        name: "Chicken Curry",
        description: "A flavorful and aromatic chicken curry that's perfect for a comforting dinner. Pairs well with rice or naan bread.",
        image: "images/chicken-curry.jpg",
        defaultServings: 4,
        prepTime: "15 minutes",
        cookTime: "40 minutes",
        difficulty: "Medium",
        ingredients: [
            { name: "Chicken Thighs", quantity: 500, unit: "g" },
            { name: "Onion", quantity: 2, unit: "medium" },
            { name: "Tomatoes", quantity: 2, unit: "medium" },
            { name: "Ginger", quantity: 1, unit: "inch" },
            { name: "Garlic", quantity: 4, unit: "cloves" },
            { name: "Green Chilies", quantity: 2, unit: "" },
            { name: "Vegetable Oil", quantity: 3, unit: "tbsp" },
            { name: "Cumin Seeds", quantity: 1, unit: "tsp" },
            { name: "Turmeric Powder", quantity: 1, unit: "tsp" },
            { name: "Coriander Powder", quantity: 2, unit: "tsp" },
            { name: "Cumin Powder", quantity: 1, unit: "tsp" },
            { name: "Red Chili Powder", quantity: 1, unit: "tsp" },
            { name: "Garam Masala", quantity: 1, unit: "tsp" },
            { name: "Salt", quantity: 1, unit: "tsp" },
            { name: "Fresh Coriander Leaves", quantity: 2, unit: "tbsp" },
            { name: "Water", quantity: 1, unit: "cup" }
        ],
        instructions: [
            "Cut chicken into bite-sized pieces and set aside.",
            "Finely chop onions, tomatoes, ginger, garlic, and green chilies.",
            "Heat oil in a large pan over medium heat. Add cumin seeds and let them splutter.",
            "Add chopped onions and sauté until golden brown.",
            "Add ginger, garlic, and green chilies. Sauté for 2 minutes until the raw smell disappears.",
            "Add chopped tomatoes and cook until they become soft and oil starts to separate.",
            "Add turmeric powder, coriander powder, cumin powder, red chili powder, and salt. Mix well.",
            "Add chicken pieces and mix to coat them with the spice mixture. Cook for 5 minutes.",
            "Add water, cover the pan, and simmer for 20-25 minutes until the chicken is cooked through and tender.",
            "Sprinkle garam masala and fresh coriander leaves. Mix well.",
            "Serve hot with rice or naan bread."
        ],
        tags: ["chicken", "curry", "indian", "dinner"]
    },
    {
        id: 5,
        name: "Greek Salad",
        description: "A refreshing and healthy Mediterranean salad with crisp vegetables, feta cheese, and olives, dressed with olive oil and lemon juice.",
        image: "images/greek-salad.jpg",
        defaultServings: 2,
        prepTime: "15 minutes",
        cookTime: "0 minutes",
        difficulty: "Easy",
        ingredients: [
            { name: "Cucumber", quantity: 1, unit: "medium" },
            { name: "Tomatoes", quantity: 2, unit: "medium" },
            { name: "Red Onion", quantity: 0.5, unit: "medium" },
            { name: "Green Bell Pepper", quantity: 0.5, unit: "medium" },
            { name: "Kalamata Olives", quantity: 15, unit: "" },
            { name: "Feta Cheese", quantity: 100, unit: "g" },
            { name: "Extra Virgin Olive Oil", quantity: 3, unit: "tbsp" },
            { name: "Lemon Juice", quantity: 1, unit: "tbsp" },
            { name: "Dried Oregano", quantity: 1, unit: "tsp" },
            { name: "Salt", quantity: 0.5, unit: "tsp" },
            { name: "Black Pepper", quantity: 0.25, unit: "tsp" }
        ],
        instructions: [
            "Dice the cucumber, tomatoes, and bell pepper into bite-sized pieces.",
            "Thinly slice the red onion.",
            "In a large bowl, combine the cucumber, tomatoes, bell pepper, red onion, and olives.",
            "Crumble the feta cheese over the vegetables.",
            "In a small bowl, whisk together olive oil, lemon juice, dried oregano, salt, and black pepper.",
            "Pour the dressing over the salad and toss gently to combine.",
            "Let the salad sit for about 10 minutes before serving to allow the flavors to meld.",
            "Serve chilled as a refreshing side dish or light meal."
        ],
        tags: ["salad", "vegetarian", "healthy", "mediterranean", "quick"]
    }
];

// Placeholder images for recipes (to be replaced with actual images)
const placeholderImages = {
    "pasta-carbonara": "https://images.unsplash.com/photo-1612874742237-6526221588e3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1771&q=80",
    "paneer-butter-masala": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
    "chocolate-cake": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1789&q=80",
    "chicken-curry": "https://images.unsplash.com/photo-1604952564555-13c3e8e3a10f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
    "greek-salad": "https://images.unsplash.com/photo-1551248429-40975aa4de74?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1690&q=80"
};