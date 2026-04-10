const express = require("express");
const app = express()
let PORT = 5000;

app.use('/about', (req,res)=>{
	res.send("Welcome to About");
})

app.use('/', (req,res)=>{
	res.send("Welcome to Home");
})

app.listen(PORT, ()=>{
    console.log(`server is listening on the ${PORT}`);
})