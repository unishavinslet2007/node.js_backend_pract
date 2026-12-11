// const express =require("express");
// const mongoose =require("mongoose");
// const cors =require("cors");
// require("dotenv").config();
// const app =express();
// app.use(cors());
// app.use(express.json());
// mongoose.connect(process.env.MONGO_URI)
// .then(()=>
// {
//     console.log("MongoDB Connection Failed :",error.message);
// })
// .catch((error)=>{
//     console.log("MongoDB Connected Successfully");
// });
// app.get("/",(req,res)=>{s
//     res.send("Backend Connected Successfully");
// });
// const PORT =process.env.PORT ||5000;
// app.listen(PORT,()=>{
//     console.log('server running on port 5000');
// });
const express =require("express");
    const cors =require("cors");
    require("dotenv").config();
    const connectDB =require("./Config/db");
    const app =express();
    app.use(cors());
    app.use(express.json());
    //student routes
    app.use("/api/students",require("./routes/studentRoutes"));
    app.get("/",(req,res) =>{
        res.send("Student CRUD Backend Running");

    });
    //start server after DB connection 
    const startServer =async() =>{
        app.listen(process.env.PORT ||5000,()=>{
            console.log("Server running on port 5000");
        });
    };
    startServer();

