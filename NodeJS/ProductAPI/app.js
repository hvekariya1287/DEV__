const express = require('express');
const mongoose = require('mongoose')
const router = require('./routes/productRoute')

const app = express();
app.use(express.json())
app.use(express.urlencoded({extended: true}))

// connect to mongoDB
mongoose.connect('mongodb://localhost:27017/ProductDB')
    .then(() => { console.log('mongoDB connected !!') })
    .catch((err) => { console.log('mongoDB error : ', err) })

// use routes
app.use('/api', router)

//start server
app.listen(1212, () => { console.log('running server on 1212') })