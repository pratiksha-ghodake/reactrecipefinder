import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import RecipeCard from "./RecipeCard";
import recipeList from "./RecipeList"; 
import FooterComponent from "./FooterComponent";

export default function RecipesComponent() {
  const location = useLocation();
  const selectedCategory = location.state?.label || null; 
  const searchedWord = location.state?.query || null; 



  const [recipes, setRecipes] = useState([]);
  const [showSelectedCategory, setShowSelectedCategory] = useState(false);
  const [selectedCategoryRecipes, setSelectedCategoryRecipes] = useState([]); // State to store selected category recipes
  const [searchedRecipeList,setSearchedRecipeList] = useState([])

  const getDishesByName = (selectedCategoryName) => {    
    console.log()     
     let recipe = recipeList.find(recipe => recipe.name.toLowerCase() === selectedCategoryName.toLowerCase());
    console.log(" inside function got recipe", recipe);   
    return recipe ? recipe.dishes : [];
  };
  
  const getDishBySearchBar =(searchTerm)=>{
    console.log("Recipe List fetched:", recipes);

    const filteredRecipes = recipes.filter((recipe) =>
      recipe.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    console.log("filteredRecipes",filteredRecipes)
    return filteredRecipes ;
  }

//this is for image button
  useEffect(() => { 
    if (selectedCategory) {
      setShowSelectedCategory(true);
      const selectedCategoryRecipes = getDishesByName(selectedCategory);
      setSelectedCategoryRecipes(selectedCategoryRecipes);  // Set selected recipes to state       
    }else {
      fetchRecipes();
    }
  }, [selectedCategory,searchedWord]); // Dependency on selectedCategory and searchedWord


  // Fetch only once when the component loads
/*   useEffect(() => {
    fetchRecipes();
  }, []);  */
  

  // when fetch is done
  useEffect(() => {
    if (searchedWord && recipes.length > 0) {
      const searchedRecipes = recipes.filter((recipe) =>
        recipe.name.toLowerCase().includes(searchedWord.toLowerCase())
      );
      console.log("Filtered recipes inside second useEffect:", searchedRecipes);
      setSearchedRecipeList(searchedRecipes);
    }
  }, [searchedWord, recipes]); // Runs only when recipes and searchedWord are updated
  

  const fetchRecipes = async () => {
    try {
      const response = await axios.get("https://dummyjson.com/recipes");
      setRecipes(response.data.recipes || []); // API data if needed later
      
    } catch (error) {
      console.error("Error fetching recipes:", error);
    }
  };

  console.log("outside if got recipe", selectedCategoryRecipes); // Now this works because selectedCategoryRecipes is managed by state

  return (
    <div>
    <div style={{ backgroundColor: "black", color: "white", minHeight: "90vh", textAlign: "center", padding: "20px"}}>
      

      <div className="d-flex flex-wrap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px", padding: "20px" }}>
        
        {/*  Show selected category recipes from RecipeList */}
        {showSelectedCategory && selectedCategoryRecipes.length > 0 ? (
          selectedCategoryRecipes.map((dish, index) => (
            <RecipeCard recipe={dish} key={dish.id} image={dish.image} title={dish.dishName} ingredients={dish.ingredients.join(", ")}  prepTime={dish.prepTime}  instructions = {dish.instructions}/>          
          ))
        ) : showSelectedCategory ? (
          <p className="text-white">No recipes found</p>
        ) : null}

        

        {!showSelectedCategory && searchedWord ? (
          searchedRecipeList.length > 0 ? (
            searchedRecipeList.map((recipe) => (
              <RecipeCard key={recipe.id} image={recipe.image} title={recipe.name} ingredients={recipe.ingredients.join(", ")} prepTime={recipe.prepTimeMinutes + " minutes"} instructions = {recipe.instructions} />
            ))
          ) : (
            <p>No recipes found for "{searchedWord}".</p>
          )
        ) : recipes.length > 0 ? (
          recipes.map((recipe) => (
            <RecipeCard recipe={recipe} key={recipe.id} image={recipe.image} title={recipe.name} ingredients={recipe.ingredients.join(", ")} prepTime={recipe.prepTimeMinutes + " minutes"} instructions = {recipe.instructions} />
          ))
        ) : (
          <p>Loading recipes...</p>
)}

      </div>
    </div>
    <FooterComponent/>
    </div>
  );


}