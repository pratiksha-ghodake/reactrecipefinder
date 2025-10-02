import React, { useState } from "react";
import FooterComponent from "./FooterComponent";

const ComponentUsComponent = () => {
    const [formData, setFormData] = useState({
        email: "",
        name: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Submitted", formData);
        alert("Your Message Sent Successfully!");
        setFormData({ email: "", name: "", message: "" });
    };
    

    return (
        <div>
        < div   style={{ textAlign: "center" , backgroundColor:"black", width: '100vw',height: '100vh',            
            padding: "130px 280px",
            backgroundColor: "black", }}>
            
                <h1 style={{color:"white"}}>Contact Us</h1>
                <h3 style={{color:"#fb7f16"}}>Have any question ?</h3>
                <p style={{color:"white"}}>Want to know about any of our ingredients or recipies? Or maybe you just want to say Aloha? Send us
                     a message below and we’ll get right back to you. </p>

                <form onSubmit={handleSubmit}>
                    <div class="form-group" style={{ display: "flex",justifyContent: "space-between",gap: "0px",marginBottom: "15px"}} >
                        {/* Email Field */}
                        <div style={{width: "48%" ,textAlign: "left"}}>
                            <label style={{color:"#fb7f16",display:"flex", fontWeight: "bold",display: "block",marginBottom: "5px",color: "rgb(251, 117, 69)"}}>Email</label>
                            <input style={{ width: "410px",padding: "10px",border: "1px solid #ccc",borderRadius: "15px",
                        color: "black"}}
                                type="email"
                                name="email"
                                id="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter a valid email address" required/>
                        </div>
                        

                        {/* Name Field */}
                        <div>
                            <label style={{color:"#fb7f16",display:"flex", marginRight:"350px",fontWeight: "bold",display: "block",marginBottom: "5px",color: "rgb(251, 117, 69)"}}>Name</label>
                            <input style={{ width: "410px",padding: "10px",border: "1px solid #ccc",borderRadius: "15px",
                        color: "black"}}
                                type="text"
                                name="name"
                                id="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your Name" required/>
                        </div>
                    </div>

                    {/* Message Field */}
                    
                        <label style={{color:"#fb7f16",marginRight: "900px",fontWeight: "bold" , marginTop:"40px"}}>Message</label>
                        <textarea style={{height: "180px", width: "100%",padding: "10px",border: "1px solid #ccc",borderRadius: "15px",
                        color: "black"}}
                            name="message"
                            id="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Enter your message"required>

                        </textarea>
                        <br></br>

                    {/* Submit Button */}
                    <button style={{backgroundColor:"#fb7f16", color: "black",  border: "none", padding: "10px 20px", fontSize: "16px", 
                    cursor: "pointer", borderRadius: "25px", marginTop: "40px",width: "120px"}}  type="submit">Submit</button>
                </form>
            
        </div>
        <FooterComponent/>
        </div>
    );
};

export default ComponentUsComponent;