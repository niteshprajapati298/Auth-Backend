const express = require('express');
const app = express();
const dotenv = require('dotenv')
dotenv.config();
const cors = require('cors')
const cookieParser = require("cookie-parser");
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const userRouter = require('./src/routes/user.routes')


app.use('/',userRouter)

app.use('/',(req,res,next)=>{
  res.send("hello world")
})

module.exports=app;
