import express from 'express'
import path from 'path';
import {fileURLToPath} from 'url'


const __filename= fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log(__filename);


// console.log(import.meta.url);

// console.log(__dirname);


const app = express();


app.get('/', (req, res)=>{
    res.sendFile(path.join(__dirname, "public", "index.html"));
})


app.get('/about', (req, res)=>{
    res.sendFile(path.join(__dirname, "public", "about.html"))
})

app.get('/api',(req, res)=>{
    res.status(200).json({
        "message": "This is Backend Part",
    })
})


app.listen(3000, ()=>{
    console.log("Server is running on port no 3000");
    
})




