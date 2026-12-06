const express=require("express")
const path=require("path")
const app=express();
const port=4000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")));

app.get("/weather",(req,res)=>{
 res.render("weather")
});

app.listen(port,()=>{
    console.log(`server is running on http://localhost:${port}`)
})