import { Express } from "express";

const app: Express = require("express")();
const port: number = 3000;
app.get("/", (_req,res)=>{
    res.status(200).send("Hello Everyone");
})

app.listen(port,()=>{
    console.log(`server is listen in ${port}`);
});