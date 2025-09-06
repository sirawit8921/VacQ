const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db'); //หลังจากสร้าง db.js
const cookieParser=require('cookie-parser');


//Load environment vars
dotenv.config({path:'./config/config.env'});

//Connect to database หลังจาก require db
connectDB();

// Route files
const hospitals = require (`./routes/hospitals`);
const auth = require('./routes/auth')

const app=express();

//add cookie parser
app.use(cookieParser());

//Body parser
app.use(express.json());
app.use('/api/v1/hospitals',hospitals);
app.use('/api/v1/auth', auth)

const PORT=process.env.PORT || 5003;
const server = app.listen(PORT, console.log('Server running in', process.env.NODE_ENV, ' mode on port', PORT));

//Handle unhandled promise rejections
process.on('unhandledRejection', (err,promise)=>{
    console.log(`Error: ${err.message}`);
    //Close server & exit process
    server.close(()=>process.exit(1));
});