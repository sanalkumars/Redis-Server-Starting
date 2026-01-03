const express = require("express");
const axios = require("axios");
const client = require("./client");



const app = express();


app.get("/",async(req , res)=>{

    const cachedValue = await client.get("users")
    if(cachedValue){
        return res.json(JSON.parse(cachedValue))
    }
    const { data } = await axios.get("https://jsonplaceholder.typicode.com/users");
    client.set("users",JSON.stringify(data));
    client.expire("users",20);

    return res.json(data)
})


app.listen(3001,()=>{
    console.log(`server running at http://localhost:3001`)
})