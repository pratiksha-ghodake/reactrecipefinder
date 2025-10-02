import { useEffect, useState } from "react";
import { Heart} from "lucide-react";

export default function RecipeCard({ recipe, image, title, ingredients, prepTime, instructions, openModalTrending, isFromTrending }) {
  const [liked, setLiked] = useState(false); 
  const [showModal, setShowModal] = useState(false);
  

  const openModal = () => {
    console.log("Opening modal...");
    console.log("Instructions:", instructions);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };
  
  useEffect(() => {
    localStorage.removeItem("favoriteRecipes");
  }, []);

  const toggleLike = () => {
    
    let storedFavorites = JSON.parse(localStorage.getItem("favoriteRecipes")) || [];
    

    if (liked) {
      // do nothing
    } else {     
      storedFavorites.push(recipe);
    }
    localStorage.setItem("favoriteRecipes", JSON.stringify(storedFavorites));
    setLiked(!liked);
  };
  return (
    <>
    <div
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
        marginTop :"100px"
      }}
    >
      {/* Image Section */}
      <div>
        <img
          src={image}
          alt={title}
          className="w-100 h-48 rounded-lg"
          style={{
            width: "300",
            height: "300px",
            objectFit:"fill",
            
          }}
        />
      </div>

      {/* Title */}
      <h2 className="text-xl font-bold mt-1 ">{title}</h2>

      {/* Ingredients */}
      <p className="text-sm mt-1" >Ingredients: {ingredients}</p>

      {/* Prep Time */}
      <p className="text-sm  mb-5">Prep Time: {prepTime}</p>

      {/* Buttons Section */}
      <div
        className="d-flex justify-content-between "
        style={{
          position: "absolute",
          bottom: "5px", 
          left: "5px",
          right: "5px",
        }}
      >
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2  rounded-lg" style={{backgroundColor:"black"}} onClick={isFromTrending ? ()=> openModalTrending(recipe) : openModal}
        >
          Get Recipe
        </button>
        <button onClick={toggleLike } style={{backgroundColor:"transparent",border:"none"}}>
          <Heart color="red" fill={ liked ? "red" : "none"} size={50} />          
        </button>
      </div>
    </div>


    {showModal && instructions && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
          <div className="modal-dialog modal-dialog-centered" >
            <div className="modal-content" style={{ backgroundColor: "black" , border:"1px solid  #fb7f16" }}>
              <div className="modal-header">
                <h5 className="modal-title" style={{ color: " #fb7f16" }}>
                  {title}
                </h5>
                <button type="button" className="btn-close" style={{ backgroundColor: " #fb7f16" }} onClick={closeModal}>
                  
                </button>
              </div>
              <div className="modal-body" style={{ color: " #fb7f16" }}>
                {instructions ? (
                  <p>{instructions}</p>
                ) : (
                  <p style={{ color: " #fb7f16" }}>No instructions available.</p>
                )}
              </div>
              <div className="modal-footer">
                <button type="button" style={{ backgroundColor: "black" ,border:"1px solid  #fb7f16"}} className="btn btn-danger" onClick={closeModal}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}