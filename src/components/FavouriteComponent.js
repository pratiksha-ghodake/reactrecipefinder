import { useState, useEffect } from "react";
import { CircleMinus } from "lucide-react";
import FooterComponent from "./FooterComponent";

export default function FavouriteComponent() {
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null); // Store selected recipe

  const openModal = (recipe) => {
    console.log("Opening modal...");
    console.log("Instructions:", recipe.instructions);
    setSelectedRecipe(recipe); // Store the clicked recipe
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedRecipe(null); // Clear selected recipe
  };

  useEffect(() => {
    const storedFavorites = JSON.parse(localStorage.getItem("favoriteRecipes")) || [];
    setFavoriteRecipes(storedFavorites);
  }, []);

  const removeRecipe = (recipeToRemove) => {
    // Filter out the recipe to be removed from the state
    if(recipeToRemove.dishName)
      {
      var updatedFavorites = favoriteRecipes.filter( (recipe) => recipe.dishName  !== recipeToRemove.dishName );
     }else
     {
      var updatedFavorites = favoriteRecipes.filter( (recipe) => recipe.name  !== recipeToRemove.name );      
     }   
    

    // Update the state
    setFavoriteRecipes(updatedFavorites);

    // Update localStorage with the new list of favorite recipes
    localStorage.setItem("favoriteRecipes", JSON.stringify(updatedFavorites));
  };

  return (
    <div>
    <div
      style={{
        backgroundColor: "black",
        color: "white",
        minHeight: "100vh",
        textAlign: "center",
        padding: "20px",    
        marginTop:"100px"
          
      }}
    >
      {favoriteRecipes.length > 0 ? (
        <div
          className="d-flex flex-wrap"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
            padding: "20px",
            marginTop:"100px" 
          }}
        >
          {favoriteRecipes.map((recipe, index) => {
            if (!recipe || !recipe.image) {
              console.log("Skipping invalid recipe:", recipe);
              return null;
            }

            return (
              <div
                key={index} // Add key for mapping
                className="text-white rounded-5xl shadow-lg p-3 mb-1 mr-1 ml-2"
                style={{
                  backgroundColor: "#C5A05F",
                  width: "320px",
                  border: "2px solid orange",
                  borderRadius: "1rem",
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  height: "700px",
                  
                  
                }}
              >
                {/* Image Section */}
                <div>
                  <img
                    src={recipe.image}
                    alt={recipe.name || recipe.dishName}
                    className="w-full h-48 rounded-lg"
                    style={{
                      width: "300px",
                      height: "300px",
                      objectFit: "cover",
                    }}
                  />
                </div>

                {/* Title */}
                <h2 className="text-xl font-bold mt-1">{recipe.name || recipe.dishName}</h2>

                {/* Ingredients */}
                <p className="text-sm mt-1">Ingredients: {recipe.ingredients}</p>

                {/* Prep Time */}
                <p className="text-sm mb-5">Prep Time: {recipe.prepTime + "Minutes"}</p>

                {/* Buttons Section */}
                <div
                  className="d-flex justify-content-between"
                  style={{
                    position: "absolute",
                    bottom: "5px",
                    left: "5px",
                    right: "5px",
                  }}
                >
                  <button
                    className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg"
                    style={{ backgroundColor: "black" }}
                    onClick={() => openModal(recipe)} // Pass the recipe
                  >
                    Get Recipe
                  </button>

                  <button
                    onClick={() => removeRecipe(recipe)} // Pass the recipe to remove
                    style={{ background: "none", color: "red", border: "none" }}
                  >
                    <CircleMinus   size={50}/>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p style={{color:'orange'}}>No favorite recipes yet!</p>
      )}

      {/* Modal for Recipe Instructions */}
      {showModal && selectedRecipe && (
        <div
          className="modal show d-block"
          tabIndex="-1"
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div className="modal-dialog modal-dialog-centered" style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
            <div className="modal-content" style={{ backgroundColor: "black" , border:"1px solid  #fb7f16"}}>
              <div className="modal-header">
                <h5 className="modal-title" style={{ color: " #fb7f16" }}>
                  {selectedRecipe.name || selectedRecipe.dishName}
                </h5>
                <button type="button" style={{ backgroundColor: " #fb7f16" }} className="btn-close" onClick={closeModal} />
              </div>
              <div className="modal-body" style={{ color: " #fb7f16" }}>
                {selectedRecipe.instructions ? (
                  <p>{selectedRecipe.instructions}</p>
                ) : (
                  <p style={{ color: " #fb7f16" }}>No instructions available.</p>
                )}
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-danger" style={{ backgroundColor: "black" ,border:"1px solid  #fb7f16"}} onClick={closeModal}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
     
    </div>
    <FooterComponent/>
    </div>
  );
}
