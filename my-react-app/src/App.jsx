

// import React from "react";
// import "./App.css";

// function App() {
//   return (
//     <div className="website">

     
//       <div className="top-bar">
//         <div className="contact-info">
//           <div className="contact-item">
//             <img src="/icons/phone-svgrepo-com.svg" alt="phone" />
//             <span>7904340937</span>
//           </div>

//           <div className="contact-item">
//             <img src="/icons/email-svgrepo-com.svg" alt="email" />
//             <span>unisha@gmail.com</span>
//           </div>

//           <div className="social-icons">
//             <img src="/icons/facebook-svgrepo-com.svg" alt="facebook" />
//             <img src="/icons/instagram-svgrepo-com.svg" alt="instagram" />
//             <img src="/icons/twitter-svgrepo-com.svg" alt="twitter" />
//             <img src="/icons/github-svgrepo-com.svg" alt="github" />
//           </div>
//         </div>
//       </div>

     
//       <nav className="navbar">
//         <h2 className="logo">UNISHA<span>.</span></h2>

//         <ul className="nav-links">
//           <li><a href="#home">Home</a></li>
//           <li><a href="#about">About</a></li>
//           <li><a href="#services">Services</a></li>
//           <li><a href="#contact">Contact</a></li>
//         </ul>

//         <button className="nav-btn">Let's Talk</button>
//       </nav>

//       <section className="hero" id="home">
//         <div className="hero-content">
//           <p className="welcome">WELCOME TO MY WEBSITE</p>

//           <h1>
//             Create Your
//             <span> Dream Website</span>
//           </h1>

//           <p className="description">
//             Welcome to my creative space. Explore my website
//             and discover amazing ideas, designs and services.
//           </p>

//           <div className="hero-buttons">
//             <button className="primary-btn">Get Started</button>
//             <button className="secondary-btn">Explore More</button>
//           </div>
//         </div>
//       </section>

//     </div>
//   );
// }

// export default App;

//react hooks

// import React from 'react'
// import About from  "./components/Grocery"
// import Info  from  "./components/Info"
// const App =() =>{
//      return(
//   <>
//     <About/>
//     <Info name="unisha"/>           
//     </>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               
    
//   )
//  }
//  export default App

// import { useState } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   return (
    // <div>
    //   <h1>Counter: {count}</h1>

    //   <button onClick={() => setCount(count + 1)}>
    //     Increment
    //   </button>

    //   <button onClick={() => setCount(count - 1)}>
    //     Decrement
    //   </button>

    //   <button onClick={() => setCount(0)}>
    //     Reset
    //   </button>
    // </div>
//   );
// }

// export default App;
// import { useState } from "react";

// function App() {
//   const [color, setColor] = useState("white");0

//   return (
//     <div
//       style={{backgroundColor:color,padding:"50px"}}>
//       <h1>color changing application</h1>
//       <button  onClick={()=>setColor("red")}>RED</button>
//       <button onClick={()=>setColor("green")}>GREEN</button>
//       <button onClick={()=>setColor("blue")}>BLUE</button>
//       <button onClick={()=>setColor("black")}>BLACK</button>
      
//     </div>
//   );
// }

// export default App;
// import {useState} from "react";
// function App() {
//   const [show,setShow]=useState(false);
//   return(
//     <div>
//       <input type={show? "text":"password"}placeholder="Enter password"/>
//       <button onClick={()=>setShow(!show)}>
//       {show ? "hide" :"show"}
//       </button>


//     </div>
//   )
// }
// export default App

// import { useState } from "react";

// function App() {
//   const [name, setName] = useState("");

//   return (
//     <div>
//       <h2>onChange Example</h2>

//       <input
//         type="text"
//         onChange={(e) => {
//           setName(e.target.value);
//         }}
//         placeholder="Enter your name:"
//       />

//       <h3>Hello {name}</h3>
//     </div>
//   );
// }

// export default App;


// import { useState } from "react";

// function App() {
//   const [name, setName] = useState("");
//   const [age, setAge] = useState("");
//   const[Department,setDepartment]=useState("");
//    const[Phonenumber,setPhonenumber]=useState("");
//     const[Email,setEmail]=useState("");
    

//   return (
//     <div>
//       <h2>Student Registration Form</h2>

//       <input
//         type="text"
//         placeholder="Enter Name"
//         onChange={(e) => setName(e.target.value)}
//       />
//       <br></br>

    

//       <input
//         type="number"
//         placeholder="Enter Age"
//         onChange={(e) => setAge(e.target.value)}
//       />
//       <br></br>
//        <input
//         type="text"
//         placeholder="Department"
//         onChange={(e) => setDepartment(e.target.value)} />
//         <br></br>
        
//       <input
//         type="number"
//         placeholder="Phone number"
//         onChange={(e) => setPhonenumber(e.target.value)}
//       />
//       <br></br>
//       <input
//         type="email"
//         placeholder="Email"
//         onChange={(e) => setEmail(e.target.value)}
//       />
//       <br></br>
    

//       <h3>Student Details</h3>

//       <h2>Name: {name}</h2>
//       <h2>Age: {age}</h2>
//       <h2>Department:{Department}</h2>
//       <h2>Phonenumber:{Phonenumber}</h2>
//       <h2>Email:{Email}</h2>
       

//     </div>

  
//   );
// }

// export default App;
 

// function App(){
//   function handleSubmit(e){
//     e.preventDefault();
//     alert("form submitted successfully");
//   }
//   return(
//     <form onSubmit={handleSubmit}> 
//     <input type="text" placeholder="enter name"/>
//     <button type="submit">submit</button>
    
//     </form>
//   );
// }
// export default App; 


// import React, { useState, useEffect } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     document.title = "Count: " + count;
//   }, [count]);

//   return (
//     <div>
//       <h2>{count}</h2>

//       <button onClick={() => setCount(count + 1)}>
//         ADD TO CARD
//       </button>
//     </div>
//   );
// }

// export default App;

// import React, { useState, useEffect } from "react";

// function App() {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     setProducts([
//       {
//         id: 1,
//         name: "Laptop",
//         <img src=""
//       },
//       {
//         id: 2,
//         name: "Mobile",
//         image: "https://placehold.co/200x150?text=Mobile"
//       },
//       {
//         id: 3,
//         name: "Headphone",
//         image: "https://placehold.co/200x150?text=Headphone"
//       }
//     ]);
//   }, []);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Product Cards</h2>

//       <div style={{
//         display: "flex",
//         gap: "20px",
//         flexWrap: "wrap"
//       }}>
//         {products.map((product) => (
//           <div key={product.id} style={{
//             width: "200px",
//             border: "1px solid gray",
//             borderRadius: "10px",
//             padding: "15px",
//             textAlign: "center",
//             boxShadow: "0 2px 5px gray"
//           }}>

//             <img
//               src={product.image}
//               alt={product.name}
//               style={{ width: "100%" }}
//             />

//             <h3>{product.name}</h3>

//             <h4>Price: ₹{product.price}</h4>

//             <button onClick={() =>
//               alert(product.name + " Added to Cart")
//             }>
//               Add to Cart
//             </button>

//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App;

//dependancy Array

// import React, { useState } from "react";

// function App() {
//   const products = [
//     {
//       id: 1,
//       name: "Laptop",
//       image: "https://placehold.co/200x150?text=Laptop"
//     },
//     {
//       id: 2,
//       name: "Mobile",
//       image: "https://placehold.co/200x150?text=Mobile"
//     },
//     {
//       id: 3,
//       name: "Headphone",
//       image: "https://placehold.co/200x150?text=Headphone"
//     }
//   ];

//   const [cart, setCart] = useState([]);
//   const [quantity, setQuantity] = useState({});

//   // Increment
//   const increment = (id) => {
//     setQuantity((prev) => ({
//       ...prev,
//       [id]: (prev[id] || 1) + 1
//     }));
//   };


//   const decrement = (id) => {
//     setQuantity((prev) => ({
//       ...prev,
//       [id]: Math.max(1, (prev[id] || 1) - 1)
//     }));
//   };


//   const addToCart = (product) => {
//     const qty = quantity[product.id] || 1;

//     setCart((prev) => {
//       const existing = prev.find(
//         (item) => item.id === product.id
//       );

//       if (existing) {
//         return prev.map((item) =>
//           item.id === product.id
//             ? { ...item, quantity: item.quantity + qty }
//             : item
//         );
//       }

//       return [
//         ...prev,
//         { ...product, quantity: qty }
//       ];
//     });
//   };


//   const cartCount = cart.reduce(
//     (total, item) => total + item.quantity,
//     0
//   );

//   return (
//     <div style={{ padding: "20px" }}>

//       <h2>Product Cards</h2>

//       <h3>🛒 Total Cart Count: {cartCount}</h3>

   
//       <div style={{
//         display: "flex",
//         gap: "20px",
//         flexWrap: "wrap"
//       }}>

//         {products.map((product) => (
//           <div
//             key={product.id}
//             style={{
//               width: "200px",
//               border: "1px solid gray",
//               borderRadius: "10px",
//               padding: "15px",
//               textAlign: "center",
//               boxShadow: "0 2px 5px gray"
//             }}
//           >

//             {/* Image */}
//             <img
//               src={product.image}
//               alt={product.name}
//               style={{
//                 width: "100%",
//                 height: "150px",
//                 objectFit: "cover"
//               }}
//             />

//             <h3>{product.name}</h3>

            
//             <div style={{ margin: "15px" }}>

//               <button
//                 onClick={() => decrement(product.id)}
//               >
//                 -
//               </button>

//               <span style={{ margin: "15px" }}>
//                 {quantity[product.id] || 1}
//               </span>

//               <button
//                 onClick={() => increment(product.id)}
//               >
//                 +
//               </button>

//             </div>

           
//             <button
//               onClick={() => addToCart(product)}
//             >
//               Add to Cart
//             </button>

//           </div>
//         ))}

//       </div>

//     </div>
//   );
// }

// export default App;

// conditional Rendering

// function App() {
//   const isLoggedIn =false;
//   if (isLoggedIn) {
//     return<h2>Welcome User!</h2>;
//   } else {
//     return<h2>Please Login</h2>;
//    }
// }
// export default App;



// function App() {
//   const mark = 34;

//   if (mark >= 90) {
//     return <h2>Grade A</h2>;
//   } 
//   else if (mark >= 75) {
//     return <h2>Grade B</h2>;
//   } 
//   else if (mark >= 50) {
//     return <h2>Grade C</h2>;
//   } 
//   else {
//     return <h2>Fail</h2>;
//   }
// }

// export default App ;

// function App() {
//    const Discount =500;
//    if (Discount >=5000)
//    {
//     return<h2>20% discount</h2>
//    }
//     else if (Discount >=3000)
//    {
//     return<h2>10% discount</h2>
//    }
//     else if (Discount >=1000)
//    {
//     return<h2>5% discount</h2>
//    }
//   else
//    {
//     return<h2>no discount</h2>
//    }
// }
// //  export default App;
// function App() {
//   const Discount = 500;

//   let percentage = 0;

//   if (Discount >= 5000) {
//     percentage = 20;
//   }
//   else if (Discount >= 3000) {
//     percentage = 10;
//   }
//   else if (Discount >= 1000) {
//     percentage = 5;
//   }
//   else {
//     percentage = 0;
//   }

//   const discountAmount = (Discount * percentage) / 100;

//   const finalAmount = Discount - discountAmount;

//   return (
//     <div>
//       <h2>0Amount: ₹{Discount}</h2>

//       <h3>Discount: {percentage}%</h3>

//       <h3>Discount Amount: ₹{discountAmount}</h3>

//       <h2>Final Amount: ₹{finalAmount}</h2>
//     </div>
//   );
// }

// export default App;

// import { useState } from "react";

// function App() {
//   const [password, setPassword] = useState("");
//   const [show, setShow] = useState(false);

//   let strength = "";

//   if (password.length === 0) {
//     strength = "";
//   } 
//   else if (
//     password.length >= 8 &&
//     /[A-Z]/.test(password) &&
//     /[a-z]/.test(password) &&
//     /[0-9]/.test(password)
//   ) {
//     strength = "Strong Password";
//   } 
//   else {
//     strength = "Weak Password";
//   }

//   return (
//     <div>
//       <h2>Password Checker</h2>

//       <input
//         type={show ? "text" : "password"}
//         placeholder="Enter Password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       />

//       <button onClick={() => setShow(!show)}>
//         {show ? "Hide" : "Show"}
//       </button>

//       <h3>{strength}</h3>
//     </div>
//   );
// }

// export default App;

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate
} from "react-router-dom";

import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Login from "./components/Login";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/home">Home</Link> |
        <Link to="/about">About</Link> |
        <Link to="/contact">Contact</Link> |
        <Link to="/login">Login</Link>
      </nav>

      <Routes>
     
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

