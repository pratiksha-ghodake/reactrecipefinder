import React from 'react';
import LandingPageImg from '../assets/LandingPageImage.jpg';
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
    const navigate = useNavigate();
    const handleClick =() =>{   
        navigate("/home");
    };
  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', marginTop:"100px"}}>
      {/* Background Image */}
      <img 
        src={LandingPageImg} 
        alt="Full Page Image"  
        style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
      />

      {/* Overlay Text */}
      <div style={{
        position: 'absolute', 
        top: '30%', 
        left: '50%', 
        transform: 'translate(-50%, -50%)', 
        color: '#fb7f16',
        fontSize: '3rem', 
        fontWeight: 'bold', 
        textAlign: 'center',
        padding: '0px 40px',
        borderRadius: '10px',
        
        width:"650px"
      }}>
        DISCOVER REAL RECIPES  <span style={{fontSize:"1.3rem",color:"white",}}>Cooking is an art, but all art requires knowing something about the technique and materials.</span>
      </div>

      <button 
        style={{
          position: 'absolute', 
          top: '50%', 
          left: '45%', 
          padding: '10px 20px', 
          fontSize: '1.5rem', 
          fontWeight: 'bold',
          textAlign: 'center',
          color: '#fb7f16',
          backgroundColor:'transparent', 
          borderRadius: '40px', 
          border: 'none', 
          border:"2px solid white",
          boxShadow: '0 4px 10px rgba(0, 0, 0, 0.3)',
          cursor: 'pointer' ,
          backdropFilter: 'blur(10px)',  
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.3)', 
        fontFamily:'aleart',
        }}
      onClick={handleClick}>
        Explore
      </button>
    </div>
  );
}
