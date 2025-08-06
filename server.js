const app = require('./app');
const DB_Connect = require('./src/db/db');
const PORT=process.env.PORT||4000;
DB_Connect().then(()=>{
   console.log("Database Connection Established");
   app.listen(PORT,()=>{
    console.log(`Server is successfuly listtening of port ${PORT}`)
})
}).catch((err)=>{
    console.log("Databse Connection Failed");
})
