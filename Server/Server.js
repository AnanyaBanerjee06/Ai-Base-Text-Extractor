import express, { json } from "express"
import cors from "cors"
import dotenv from "dotenv"

dotenv.config();
const App = express();
const Port = process.env.PORT || 6400
App.use(cors());
App.use(express.json());
App.listen(Port,()=> console.log(`server is running on port no : ${Port}`));

