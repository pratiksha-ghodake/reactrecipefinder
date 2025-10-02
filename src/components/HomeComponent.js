import React, { useState } from "react";
import "../Style/Navbar.css";
import { useNavigate } from "react-router-dom";
import noodles_image from "../assets/noodles_image.png";
import sweets_image from "../assets/sweets_image.png";
import north_india_image from "../assets/north_india_image.png";
import shawarma_image from "../assets/shawarma_image.png";
import pizza_image from "../assets/pizza_image.png";
import ice_cream_image from "../assets/ice_cream_image.png";
import italian_image from "../assets/italian_image.png";
import kichadi_image from "../assets/kichadi_image.png";
import chaat_image from "../assets/chaat_image.png";
import biryani_image from "../assets/biryani_image.png";
import milk_shake_image from "../assets/milk_shake_image.png";
import pulao_image from "../assets/pulao_image.png";
import FooterComponent from "./FooterComponent";

export default function HomePage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();    
    console.log("Searching for:", query);
    navigate("/recipes", { state: { query } }); 
  };

  const labels = [
    "CHINESE",
    "SWEETS",
    "NORTH INDIAN",
    "SHAWARMA",
    "PIZZA",
    "ICE CREAM",
    "ITALIAN",
    "KICHIDI",
    "CHAAT",
    "BIRYANI",
    "MILKSHAKE",
    "PULAO",
  ];
  const imageUrls = [
    noodles_image,
    sweets_image,
    north_india_image,
    shawarma_image,
    pizza_image,
    ice_cream_image,
    italian_image,
    kichadi_image,
    chaat_image,
    biryani_image,
    milk_shake_image,
    pulao_image,
  ];

  const handleDishClick = (label) => {
    navigate("/recipes", { state: { label } }); 
    console.log("Navigating with label:", label);

  };

  return (
    <div>
    <div
      style={{
        backgroundColor: "black",
        color: "white",
        minHeight: "90vh",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "20px",
        marginTop :"100px"
      }}
    >
      {/* First Column */}
      <div style={{ paddingTop: "200px", marginLeft: "80px" }}>
        <p
          id="home-quote"
          style={{
            fontSize: "3vw",
            marginBottom: "5px",
            textAlign: "left",
            lineHeight: "1.2",
          }}
        >
          COOKING GONE WRONG ?
        </p>
        <p
          id="home-quote"
          style={{
            fontSize: "3vw",
            marginBottom: "40px",
            textAlign: "left",
            lineHeight: "1.2",
          }}
        >
          WANNA TRY A NEW RECIPE ?
        </p>
        <form className="search-bar" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="  Search for recipes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
            style={{
              marginTop: 20,
              borderRadius: 10,
              width: "80%",
              height: 40,
              padding: "5px",
              fontSize: "16px",
            }}
          />
          <button
            style={{
              backgroundColor: "transparent",
              border: "none",
              padding: 0,
              marginLeft: 10,
              cursor: "pointer",
              color: "white",
            }}
            type="submit"
            className="search-button"
          >
            <i
              style={{
                fontSize: "30px",
                verticalAlign: "middle",
              }}
              className="bi bi-search"
            ></i>
          </button>
        </form>
      </div>

      {/* Second Column - 3x4 Button Matrix */}
      <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", 
    gap: "18px", 
    justifyContent: "center",
    alignItems: "center",
  }}
>
  {labels.map((label, index) => (
    <div
      key={index}
      style={{
        textAlign: "center",
      }}
    >
      <button
        style={{
          width: "120px",
          height: "120px",
          borderRadius: "50%",
          overflow: "hidden",
          border: "none",
          cursor: "pointer",
          background: "black",
        }}
        className="dish-btns"
        onClick={() => handleDishClick(label)}
      >
        <img
          src={imageUrls[index]}
          alt={` ${label}`}
          style={{
            width: "100%",
            height: "100%",
            objectFit:"contain",
          }}
        />
      </button>
      <label
        style={{
          display: "block",
          marginTop: "5px",
          fontSize: "14px",
          color: "#fb7f16",
        }}
      >
        {label}
      </label>
    </div>
  ))}
</div>

    </div>
<FooterComponent/>
</div>

    
  );
}
