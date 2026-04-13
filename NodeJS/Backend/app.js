require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const router = require('./Routes/router')
const app = express()
app.use(express.json())


mongoose.connect(`mongodb://localhost:27017/${process.env.MONGODB_URL}`)
 .then(() => { console.log('mongoDB connected !!') })
 .catch((err) => { console.log('mongoDB error : ', err) })


app.use('/api',router)

app.listen(process.env.PORT,()=>{
    console.log(`Server started at${process.env.PORT}`)
})