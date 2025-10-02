import React, { useEffect, useState } from 'react'
import RecipeCard from './RecipeCard';
import axios from 'axios';
import Slider from 'react-slick'; // Import the carousel component

export default function TrendingComponent() {
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null); 

  const openModalTrending = (recipe) => {
    setSelectedRecipe(recipe);
  };

  // Close Modal Function
  const closeModalTrending = () => {
    setSelectedRecipe(null);
  };


  useEffect(() => {
    axios.get("https://dummyjson.com/recipes")
      .then((response) => {
        console.log("Full API Response:", response.data);
        if (response.data && Array.isArray(response.data.recipes)) {
          setRecipes(response.data.recipes);
        } else {
          console.error("Invalid data format received");
        }
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  const sortedRecipes = [...recipes].sort((a, b) => b.rating - a.rating);
  const groupedRecipes = sortedRecipes.slice(0, 10);

  // Carousel settings
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3, // Adjust how many cards to show at once
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div>
    <div style={{ backgroundColor: "black", color: "white", minHeight: "90vh", textAlign: "center", padding: "100px" }}>
      <Slider {...settings}> {/* Apply carousel settings */}
        {groupedRecipes.length > 0 ? (
          groupedRecipes.map((dish) => (
            <div key={dish.id}>
             <RecipeCard key={dish.id} recipe={dish} image={dish.image} title={dish.name} ingredients={dish.ingredients.join(", ")} prepTime={dish.prepTimeMinutes + " minutes"} instructions = {dish.instructions} openModalTrending={() => openModalTrending(dish)} isFromTrending = 'true'/>          
            </div>
          ))
        ) : (
          <p className="text-white">No recipes found</p>
        )}
      </Slider>
      {selectedRecipe && selectedRecipe.instructions && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
          <div className="modal-dialog modal-dialog-centered" >
            <div className="modal-content" style={{ backgroundColor: "black" , border:"1px solid  #fb7f16" }}>
              <div className="modal-header">
                <h5 className="modal-title" style={{ color: " #fb7f16" }}>
                  {selectedRecipe.title}
                </h5>
                <button type="button" className="btn-close" style={{ backgroundColor: " #fb7f16" }} onClick={closeModalTrending}>
                  
                </button>
              </div>
              <div className="modal-body" style={{ color: " #fb7f16" }}>
                {selectedRecipe.instructions ? (
                  <p>{selectedRecipe.instructions}</p>
                ) : (
                  <p style={{ color: " #fb7f16" }}>No instructions available.</p>
                )}
              </div>
              <div className="modal-footer">
                <button type="button" style={{ backgroundColor: "black" ,border:"1px solid  #fb7f16"}} className="btn btn-danger" onClick={closeModalTrending}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>

    </div>
  );
}

