const mysql = require('mysql2/promise');
const express = require('express');
const app = express();

// DB connection
const db = mysql.createPool({
    host: 'localhost',
    user: 'myDBuser',
    password: 'myDBuser@3266',
    database: 'mydb',
    connectionLimit: 10,
    waitForConnections: true,
    queueLimit: 0
})


app.get('/test', (req, res)=>{
    res.send("backend in running")
})

async function startserver(){
    try{
        await db.getConnection();
        console.log("DB connected successfully")
        app.listen(4001, ()=>{
            console.log("server is running on port 4001")
        })
    }
    catch (error){
        console.log(error)
    }
} 

startserver();
