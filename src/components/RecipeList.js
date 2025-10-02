const recipes = [
    {
      name: "Chinese",
      dishes: [
        {
          dishName: "Fried Rice",
          ingredients: [
            "Rice",
            "Carrots",
            "Beans",
            "Green peas",
            "Spring onions",
            "Soy sauce",
            "Garlic",
            "Egg",
            "Salt",
            "Pepper"
          ],
          instructions: "Cook rice and set aside. In a wok, sauté garlic and vegetables, add rice, soy sauce, and mix well. Scramble the egg in the wok and combine.",
          image: "https://www.licious.in/blog/wp-content/uploads/2022/12/Shutterstock_1043177881.jpg",
          prepTime: "30 minutes"

        },
        {
          dishName: "Spring Rolls",
          ingredients: [
            "Spring roll wrappers",
            "Cabbage",
            "Carrot",
            "Bean sprouts",
            "Soy sauce",
            "Ginger",
            "Garlic",
            "Oil"
          ],
          instructions: "Shred the vegetables and stir-fry with garlic and ginger. Roll the mixture in spring roll wrappers and deep fry until golden brown.",
          image: "https://cdn.loveandlemons.com/wp-content/uploads/2013/10/spring-rolls.jpg",
          prepTime: "30 minutes"

        },
        {
          dishName: "Sweet and Sour Chicken",
          ingredients: [
            "Chicken", "Bell peppers", "Pineapple", "Vinegar", "Sugar", "Soy sauce", "Cornstarch", "Garlic", "Ginger"
          ],
          instructions: "Fry chicken pieces until crispy, then stir-fry with bell peppers, pineapple, and the sweet-sour sauce made of vinegar, sugar, and soy sauce.",
          image: "https://mymorningmocha.com/wp-content/uploads/2023/08/Sweet-And-Sour-Chicken-Recipe.jpg",
          prepTime: "45 minutes"
        },
        {
          dishName: "Kung Pao Chicken",
          ingredients: [
            "Chicken", "Peanuts", "Green bell peppers", "Onions", "Soy sauce", "Rice vinegar", "Chili peppers", "Ginger", "Garlic"
          ],
          instructions: "Stir-fry chicken with peanuts, bell peppers, onions, and sauce made from soy sauce, rice vinegar, and chili peppers.",
          image: "https://www.chilipeppermadness.com/wp-content/uploads/2021/03/Kung-Pao-Chicken-SQ.jpg",
          prepTime: "40 minutes"
        }

      ]
    },
    {
      name: "Sweets",
      dishes: [
        {
          dishName: "Gulab Jamun",
          ingredients: [
            "Milk powder",
            "Flour",
            "Baking soda",
            "Ghee",
            "Sugar",
            "Water",
            "Cardamom",
            "Rose water"
          ],
          instructions: "Make a dough from milk powder, flour, and ghee. Shape into balls and deep fry. Soak in sugar syrup flavored with cardamom and rose water.",
          image: "https://www.funfoodfrolic.com/wp-content/uploads/2020/07/Gulab-Jamun-Thumbnail-1170x1170.jpg",
          prepTime: "1 hour"
        },
        {
          dishName: "Rasgulla",
          ingredients: [
            "Milk",
            "Lemon juice",
            "Sugar",
            "Water",
            "Cardamom"
          ],
          instructions: "Curdle milk with lemon juice and knead the chhena. Shape into balls and cook in sugar syrup with cardamom.",
          image: "https://image.freepik.com/free-photo/indian-rasgulla-rosogulla-dessert-sweet-served-bowl-selective-focus_466689-28511.jpg",
          prepTime: "1 hour 15 minutes"

        },
        {
          dishName: "Jalebi",
          ingredients: [
            "All-purpose flour", "Sugar", "Water", "Saffron", "Baking soda", "Ghee"
          ],
          instructions: "Prepare a batter, fry in oil in a spiral shape, then soak in sugar syrup flavored with saffron.",
          image: "https://www.boldsky.com/img/2021/01/jalebi-recipe-1610019725.jpg",
          prepTime: "45 minutes"
        },
        {
          dishName: "Ladoo",
          ingredients: [
            "Besan", "Sugar", "Ghee", "Cardamom", "Cashews", "Raisins"
          ],
          instructions: "Roast besan in ghee, add sugar and cardamom. Shape into small balls and garnish with cashews and raisins.",
          image: "https://t4.ftcdn.net/jpg/01/10/72/71/360_F_110727174_TdSrQM2Oa0POZr073oYIMa0e9UemT2sm.jpg",
          prepTime: "30 minutes"
        }

      ]
    },
    {
      name: "North Indian",
      dishes: [
        {
          dishName: "Paneer Butter Masala",
          ingredients: [
            "Paneer",
            "Butter",
            "Tomatoes",
            "Cream",
            "Ginger garlic paste",
            "Garam masala",
            "Cumin",
            "Onions",
            "Salt"
          ],
          instructions: "Cook tomatoes, onions, and ginger garlic paste into a gravy, then add paneer, butter, and cream. Simmer with garam masala.",
          image: "https://i.pinimg.com/originals/2c/23/a9/2c23a9a24b7b031f5ad01c900a9993d7.jpg",
          prepTime: "45 minutes"
        },
        {
          dishName: "Aloo Paratha",
          ingredients: [
            "Wheat flour",
            "Potatoes",
            "Onions",
            "Green chilies",
            "Coriander",
            "Ghee",
            "Salt"
          ],
          instructions: "Stuff boiled potatoes with spices and roll into dough. Cook on a griddle with ghee until golden brown.",
           image: "https://images.hindustantimes.com/img/2023/01/25/1600x900/aloo_paratha_1645109648403_1674659245063_1674659245063.jpg",
          prepTime: "40 minutes"
        },
        {
          dishName: "Chole Bhature",
          ingredients: [
            "Chickpeas", "Onions", "Tomatoes", "Ginger garlic paste", "Garam masala", "Baking soda", "Flour", "Yogurt"
          ],
          instructions: "Cook chickpeas in a spicy gravy, serve with deep-fried bread (bhature).",
          image: "https://www.yumcurry.com/wp-content/uploads/2021/08/chole-bhature.jpg",
          prepTime: "1 hour"
        },
        {
          dishName: "Dal Makhani",
          ingredients: [
            "Black lentils", "Kidney beans", "Butter", "Cream", "Tomatoes", "Ginger garlic paste", "Cumin", "Garam masala"
          ],
          instructions: "Cook lentils and kidney beans in a pressure cooker, then simmer in a rich gravy of butter, cream, and spices.",
          image: "https://recipes.timesofindia.com/thumb/53097626.cms?imgsize=156015&width=800&height=800",
          prepTime: "1 hour 30 minutes"
        }

      ]
    },
    {
      name: "Shawarma",
      dishes: [
        {
          dishName: "Chicken Shawarma",
          ingredients: [
            "Chicken",
            "Garlic",
            "Yogurt",
            "Lemon juice",
            "Cumin",
            "Paprika",
            "Tahini",
            "Olive oil",
            "Pita bread"
          ],
          instructions: "Marinate chicken with garlic, yogurt, lemon, and spices. Grill or roast, then serve with tahini sauce in pita bread.",
          image: "https://thumbs.dreamstime.com/b/beef-shawarma-dark-background-pita-bread-photo-menu-255481305.jpg",
          prepTime: "1 hour"
        },
        {
          dishName: "fish Shawarma",
          ingredients: [
            "fish", "Garlic", "Yogurt", "Lemon juice", "Cumin", "Coriander", "Cayenne pepper", "Tahini", "Pita bread"
          ],
          instructions: "Marinate fish with garlic, yogurt, lemon, and spices. Roast, then serve in pita bread with tahini sauce.",
          image: "https://i1.wp.com/eatwellabi.com/wp-content/uploads/2019/02/fish-shawarma-wrap.jpg?fit=2048%2C1068&ssl=1",
          prepTime: "1 hour"
        },
        {
          dishName: "Falafel Shawarma",
          ingredients: [
            "Chickpeas", "Garlic", "Cumin", "Coriander", "Parsley", "Tahini", "Olive oil", "Pita bread"
          ],
          instructions: "Make falafel from chickpeas and spices, fry, and serve in pita bread with tahini sauce.",
          image: "https://ottawashawarmastation.ca/wp-content/uploads/2022/10/Falafel-Sandwiches-1920x1200-1.png",
          prepTime: "40 minutes"
        },
        {
          dishName: "Shawarma Fries",
          ingredients: [
            "Potatoes", "Olive oil", "Cumin", "Paprika", "Garlic powder", "Lemon juice", "Tahini"
          ],
          instructions: "Fry potatoes seasoned with cumin, paprika, and garlic. Serve with tahini sauce and lemon juice.",
          image: "https://img.freepik.com/premium-photo/arabic-shawarma-with-fries-ketchup-raita-served-dish-isolated-grey-background-side-view-fastfood_689047-1158.jpg?w=2000",
          prepTime: "30 minutes"
        }

      ]
    },
    {
      name: "Pizza",
      dishes: [
        {
          dishName: "Margherita Pizza",
          ingredients: [
            "Pizza dough",
            "Tomato sauce",
            "Mozzarella cheese",
            "Basil leaves",
            "Olive oil"
          ],
          instructions: "Roll out dough, spread tomato sauce, add cheese, and bake. Garnish with fresh basil and drizzle with olive oil.",
          image: "https://blog.williams-sonoma.com/wp-content/uploads/2020/05/Pizza-Margherita.jpg",
          prepTime: "1 hour"
        },
        {
          dishName: "Pepperoni Pizza",
          ingredients: [
            "Pizza dough",
            "Tomato sauce",
            "Mozzarella cheese",
            "Pepperoni"
          ],
          instructions: "Spread sauce on dough, add cheese, and top with pepperoni. Bake until golden.",
          image: "https://wallpaperaccess.com/full/4847308.jpg",
          prepTime: "1 hour"
        },
        {
          dishName: "Vegetarian Pizza",
          ingredients: [
            "Pizza dough", "Tomato sauce", "Mozzarella cheese", "Olives", "Bell peppers", "Mushrooms", "Spinach"
          ],
          instructions: "Spread sauce, add vegetables, cheese, and bake until golden.",
          image: "https://www.vegrecipesofindia.com/wp-content/uploads/2020/11/pizza-recipe.jpg",
          prepTime: "1 hour"
        },
        {
          dishName: "BBQ Chicken Pizza",
          ingredients: [
            "Pizza dough", "BBQ sauce", "Chicken", "Red onions", "Mozzarella cheese", "Cilantro"
          ],
          instructions: "Top pizza dough with BBQ sauce, cooked chicken, red onions, and cheese. Bake and garnish with cilantro.",
          image: "https://www.kitchenkonfidence.com/wp-content/uploads/2019/09/BBQ-Chicken-Pizza-4.jpg",
          prepTime: "1 hour"
        }

      ]
    },
    {
      name: "Ice Cream",
      dishes: [
        {
          dishName: "Vanilla Ice Cream",
          ingredients: [
            "Milk",
            "Sugar",
            "Cream",
            "Vanilla extract",
            "Egg yolks"
          ],
          instructions: "Heat milk and cream, whisk in sugar and egg yolks, then cool. Churn with vanilla extract until creamy.",
          image: "https://www.southernkissed.com/wp-content/uploads/2015/06/Vanilla-Ice-Cream.jpg",
          prepTime: "30 minutes"
        },
        {
          dishName: "Chocolate Ice Cream",
          ingredients: [
            "Milk", "Sugar", "Cocoa powder", "Cream", "Egg yolks", "Vanilla extract"
          ],
          instructions: "Heat milk and cream with cocoa, whisk in sugar and egg yolks, then cool. Churn with vanilla extract.",
          image: "https://veenaazmanov.com/wp-content/uploads/2017/07/Homemade-Chocolate-Ice-Cream-3.jpg",
          prepTime: "30 minutes"
        },
        {
          dishName: "Strawberry Ice Cream",
          ingredients: [
            "Strawberries", "Milk", "Sugar", "Cream", "Egg yolks", "Vanilla extract"
          ],
          instructions: "Puree strawberries, mix with milk, cream, and sugar, then churn with egg yolks and vanilla extract.",
          image: "https://www.tasteofhome.com/wp-content/uploads/2018/01/exps8708_C2640C49B_RMS-2.jpg",
          prepTime: "30 minutes"
        },
        {
          dishName: "Mango Ice Cream",
          ingredients: [
            "Mangoes", "Milk", "Sugar", "Cream", "Egg yolks", "Vanilla extract"
          ],
          instructions: "Puree mangoes, mix with milk, cream, and sugar, then churn with egg yolks and vanilla extract.",
          image: "https://1.bp.blogspot.com/-hmb5Cwru7nI/XuIHF7bAYuI/AAAAAAAAA6c/lOafMU19SNAWRKhVmAbWWNBGCTZRHsmSwCK4BGAsYHg/s1950/mango-icecream.jpg",
          prepTime: "30 minutes"
        }

      ]
    },
    {
      name: "Italian",
      dishes: [
        {
          dishName: "Spaghetti Carbonara",
          ingredients: [
            "Spaghetti",
            "Eggs",
            "Pancetta",
            "Parmesan",
            "Garlic",
            "Black pepper"
          ],
          instructions: "Cook pasta and set aside. Sauté pancetta and garlic, then mix with egg and Parmesan to create a creamy sauce.",
          image: "https://www.sipandfeast.com/wp-content/uploads/2022/09/spaghetti-carbonara-recipe-snippet.jpg",
          prepTime: "30 minutes"
        },
        {
          dishName: "Margherita Pizza",
          ingredients: [
            "Pizza dough",
            "Tomato sauce",
            "Mozzarella cheese",
            "Fresh basil",
            "Olive oil"
          ],
          instructions: "Spread tomato sauce on dough, top with mozzarella, bake until crispy, then garnish with basil and drizzle with olive oil.",
          image: "https://laurenslatest.com/wp-content/uploads/2021/01/margherita-pizza-recipe-04.jpg",
          prepTime: "1 hour"
        },
        {
          dishName: "Lasagna",
          ingredients: [
            "Lasagna sheets",
            "Ground beef",
            "Ricotta cheese",
            "Mozzarella cheese",
            "Tomato sauce",
            "Garlic",
            "Onions",
            "Parmesan cheese"
          ],
          instructions: "Layer lasagna sheets with beef sauce, ricotta, mozzarella, and Parmesan. Bake until golden.",
          image: "https://www.simplyrecipes.com/thmb/YuOMkKKjH9ezQGCetN7yAmVFANc=/2000x1333/filters:no_upscale():max_bytes(150000):strip_icc()/__opt__aboutcom__coeus__resources__content_migration__simply_recipes__uploads__2012__11__Vegetarian-Lasagna-LEAD-1-6173a71bfd1347aa8d7659150e87b8f4.jpg",
          prepTime: "2 hours"
        },
        {
          dishName: "Fettuccine Alfredo",
          ingredients: [
            "Fettuccine pasta",
            "Heavy cream",
            "Butter",
            "Parmesan cheese",
            "Garlic",
            "Black pepper"
          ],
          instructions: "Cook fettuccine. Melt butter with cream and garlic, mix in Parmesan. Combine with pasta and season with pepper.",
          image: "https://i1.wp.com/eatsdelightful.com/wp-content/uploads/2020/09/fettuccine-alfredo-complete.jpg?fit=1728%2C1996&ssl=1",
          prepTime: "30 minutes"
        }
      ]
    },
    {
      name: "Kichidi",
      dishes: [
        {
          dishName: "Moong Dal Kichidi",
          ingredients: [
            "Moong dal",
            "Rice",
            "Cumin",
            "Turmeric",
            "Ginger",
            "Ghee",
            "Salt"
          ],
          instructions: "Cook rice and dal with cumin, turmeric, ginger, and ghee until soft and porridge-like.",
          image: "https://www.cookwithmanali.com/wp-content/uploads/2016/04/Moong-Dal-Khichdi-500x500.jpg",
          prepTime: "30 minutes"
        }
      ]
    },
    {
      name: "Chaat",
      dishes: [
        {
          dishName: "Pani Puri",
          ingredients: [
            "Puri",
            "Boiled potatoes",
            "Chickpeas",
            "Tamarind chutney",
            "Cumin powder",
            "Mint water",
            "Salt"
          ],
          instructions: "Fill puris with potatoes, chickpeas, chutney, and mint water. Serve immediately.",
          image: "https://cdn.pixabay.com/photo/2024/02/28/04/13/ai-generated-8601143_960_720.jpg",
          prepTime: "30 minutes"
        },
        {
          dishName: "Bhel Puri",
          ingredients: [
            "Puffed rice",
            "Sev",
            "Onions",
            "Tomatoes",
            "Coriander",
            "Tamarind chutney",
            "Cumin powder",
            "Chili powder",
            "Lemon juice"
          ],
          instructions: "Mix puffed rice, sev, onions, tomatoes, and coriander. Add chutneys and spices, toss well.",
          image: "https://vegecravings.com/wp-content/uploads/2018/06/Bhel-Puri-Recipe-Step-By-Step-Instructions.jpg",
          prepTime: "20 minutes"
        },
        {
          dishName: "Dhokla",
          ingredients: [
            "Chickpea flour",
            "Yogurt",
            "Ginger",
            "Mustard seeds",
            "Curry leaves",
            "Green chilies",
            "Salt"
          ],
          instructions: "Prepare a batter from chickpea flour, yogurt, and spices. Steam the batter, then temper with mustard seeds and curry leaves.",
          image: "https://www.goanobserver.in/wp-content/uploads/2018/10/dhokla.jpg",
          prepTime: "30 minutes"
        },
        {
          dishName: "Samosa",
          ingredients: [
            "Potatoes",
            "Peas",
            "Cumin seeds",
            "Turmeric",
            "Chili powder",
            "Coriander",
            "Samosa wrappers",
            "Oil"
          ],
          instructions: "Make a filling by cooking potatoes and peas with spices. Stuff in samosa wrappers and deep fry.",
          image: "https://myfoodstory.com/wp-content/uploads/2021/08/Punjabi-Samosa-1.jpg",
          prepTime: "1 hour"
        }
      ]
    },
    {
      name: "Biryani",
      dishes: [
        {
          dishName: "Chicken Biryani",
          ingredients: [
            "Chicken",
            "Rice",
            "Yogurt",
            "Onions",
            "Tomatoes",
            "Ginger garlic paste",
            "Biryani spices"
          ],
          instructions: "Marinate chicken in yogurt and spices. Cook rice separately. Layer chicken and rice, then cook together in a pot.",
          image: "https://www.cubesnjuliennes.com/wp-content/uploads/2020/07/Chicken-Biryani-Recipe.jpg",
          prepTime: "1 hour 30 minutes"
        },
        ,
    {
      dishName: "Mutton Biryani",
      ingredients: [
        "Mutton",
        "Rice",
        "Onions",
        "Tomatoes",
        "Ginger garlic paste",
        "Biryani spices",
        "Yogurt"
      ],
      instructions: "Marinate mutton in yogurt and spices. Cook rice separately. Layer mutton and rice, then cook together in a pot.",
      image: "https://www.cubesnjuliennes.com/wp-content/uploads/2021/03/Best-Mutton-Biryani-Recipe.jpg",
      prepTime: "2 hours"
    },
    {
      dishName: "Vegetable Biryani",
      ingredients: [
        "Rice",
        "Mixed vegetables",
        "Onions",
        "Tomatoes",
        "Ginger garlic paste",
        "Biryani spices",
        "Yogurt"
      ],
      instructions: "Cook rice and vegetables separately. Layer with fried onions, tomatoes, and spices, then cook together.",
      image: "https://www.madhuseverydayindian.com/wp-content/uploads/2022/11/easy-vegetable-biryani.jpg",
      prepTime: "1 hour 30 minutes"
    },
    {
      dishName: "Egg Biryani",
      ingredients: [
        "Rice",
        "Eggs",
        "Onions",
        "Tomatoes",
        "Biryani spices",
        "Ginger garlic paste"
      ],
      instructions: "Fry boiled eggs, cook rice, and layer with fried onions, tomatoes, and spices. Simmer to cook together.",
      image: "https://spicecravings.com/wp-content/uploads/2020/10/Egg-Biryani-Featured-1.jpg",
      prepTime: "1 hour 15 minutes"
    }

      ]
    },
    {
      name: "Milkshake",
      dishes: [
        {
          dishName: "Chocolate Milkshake",
          ingredients: [
            "Milk",
            "Ice cream",
            "Chocolate syrup",
            "Sugar"
          ],
          instructions: "Blend milk, ice cream, chocolate syrup, and sugar until smooth.",
          image: "https://www.sugarandsoul.co/wp-content/uploads/2021/04/chocolate-milkshake-8.jpg",
          prepTime: "10 minutes"
        },
    {
      dishName: "Vanilla Milkshake",
      ingredients: [
        "Milk",
        "Vanilla ice cream",
        "Sugar",
        "Vanilla extract"
      ],
      instructions: "Blend milk, vanilla ice cream, sugar, and vanilla extract until smooth.",
      image: "https://www.thechunkychef.com/wp-content/uploads/2016/07/Skinny-Vanilla-Protein-Milkshake-3.jpg",
      prepTime: "10 minutes"
    },
    {
      dishName: "Strawberry Milkshake",
      ingredients: [
        "Milk",
        "Strawberries",
        "Sugar",
        "Vanilla ice cream"
      ],
      instructions: "Blend milk, strawberries, sugar, and ice cream until smooth.",
      image: "https://bakesbychichi.com/wp-content/uploads/2020/06/DSC_1847.jpg",
      prepTime: "10 minutes"
    },
    {
      dishName: "Mango Milkshake",
      ingredients: [
        "Mangoes",
        "Milk",
        "Sugar",
        "Vanilla ice cream"
      ],
      instructions: "Blend mangoes, milk, sugar, and vanilla ice cream until smooth.",
      image: "https://www.funfoodfrolic.com/wp-content/uploads/2021/05/Mango-Shake-1.jpg",
      prepTime: "10 minutes"
    }

      ]
    },
    {
      name: "Pulao",
      dishes: [
        {
          dishName: "Vegetable Pulao",
          ingredients: [
            "Rice",
            "Mixed vegetables",
            "Cumin",
            "Ginger garlic paste",
            "Garlic",
            "Cinnamon",
            "Bay leaf",
            "Salt"
          ],
          instructions: "Sauté cumin, garlic, and ginger. Add vegetables, rice, and water. Cook until rice is done.",
          image: "https://www.archanaskitchen.com/images/archanaskitchen/1-Author/garimasgautam-gmail.com/Nepalese_Veg_Pulao.jpg",
           prepTime: "40 minutes"
        },
        
    {
      dishName: "Mutton Pulao",
      ingredients: [
        "Mutton",
        "Rice",
        "Onions",
        "Tomatoes",
        "Garlic",
        "Ginger",
        "Cumin",
        "Bay leaf"
      ],
      instructions: "Cook mutton with onions and spices. Add rice and water, and cook until rice is tender.",
      image: "https://www.licious.in/blog/wp-content/uploads/2020/12/Mutton-Pulao.jpg",
      prepTime: "1 hour 15 minutes"
    },
    {
      dishName: "Chicken Pulao",
      ingredients: [
        "Chicken",
        "Rice",
        "Onions",
        "Tomatoes",
        "Garlic",
        "Ginger",
        "Cinnamon",
        "Cloves"
      ],
      instructions: "Cook chicken with spices, then add rice and water. Cook until rice is fully cooked.",
      image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2023/05/chicken-pulao-recipe.webp",
      prepTime: "1 hour"
    },
    {
      dishName: "Paneer Pulao",
      ingredients: [
        "Paneer",
        "Rice",
        "Onions",
        "Tomatoes",
        "Garlic",
        "Cinnamon",
        "Bay leaf",
        "Salt"
      ],
      instructions: "Sauté onions, garlic, and spices. Add paneer and rice, cook with water until done.",
      image: "https://www.whiskaffair.com/wp-content/uploads/2019/08/Paneer-Pulao-1-3.jpg",
      prepTime: "45 minutes"
    }

      ]
    }
  ];
  export default recipes;
  