import "reflect-metadata";
import express from "express";
import dotenv from "dotenv";
import { createServer } from "http";
import { AppDataSource } from "./db/db.source";
import routes from "./router";
import cors from "cors";



dotenv.config();

const app=express();
const server= createServer(app);
app.use(cors({origin:"*"}))

app.use(express.json());
app.use(express.urlencoded({extended:true}));
console.log(routes);
app.use(routes);

async function initializeProject(){
    try{

        const conn= await AppDataSource.initialize();
        if(conn)
        {
            console.log("database connected")
        }
        const PORT=process.env.PORT;
        server.listen(PORT,()=>{console.log(`server run at ${PORT}`)})

    }catch(error:any){
        console.log("failed to connected server", error);

    }
}
initializeProject();
