const express=require("express");
const mysql=require("mysql2");
const app=express();
const db=mysql.createConnection(
  { host:"db",
    user:"root",
    password:"root",
    database:"testdb"
  }
);
db.connect((err)=>{
 if(err) console.log(err);
else console.log("MYSQL CONNECTED");
})

app.get("/",(req,res)=>{
res.send("be running:")
})
app.listen(3000,()=>{
console.log("server running")
})
