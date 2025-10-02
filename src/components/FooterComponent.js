import React from "react";


function FooterComponent() {
  return (
    <footer style={{backgroundColor:"black",width:"100%", color:"#fb7f16 ", paddingTop:'100px'}}>

        <div className="flex items-center text-center">
          <h2 className="text-white text-2xl font-semibold ">Recreate a Recipe</h2>
          <p className="text-red px-5 ">
            Figure out what's in your food! Use this professional technique to recreate a recipe from any nutrition label.
          </p>
        
        </div>
        {/* Social Media Icons */}
       
      <p className='text-center '>
      <i className="fa-brands fa-facebook-f bg-white text-danger p-2 rounded me-3 "></i>
      <i className="fa-brands fa-twitter bg-white text-danger p-2 rounded me-3"></i>
      <i class="fa-brands fa-instagram  bg-white text-danger p-2 rounded me-3"></i>
      </p>
      <p className='text-center text-white '>&copy; 2024 Freeeze. All Rights Reserved.</p>
      <p className="pb-3">
            <a className='text-white' href=''>Privacy Policy</a> 
            <a className='text-white' href=''> | Terms of Services</a>

        </p>
      
    </footer>
  );
}

export default FooterComponent;