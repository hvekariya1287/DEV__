const express = require('express')

const path = require('path')
const app = express();

app.get('/',(req, res) => {
    res.sendFile(__dirname + '/home.html')
})
app.get('/home',(req, res) => {
    res.sendFile(__dirname + '/home.html')
})
app.get('/about',(req, res) => {
    res.sendFile(path.join(__dirname , '/about.html'))
})
app.get('/contact',(req, res) => {
    res.sendFile(__dirname + '/contact.html')
})

// for page not found

app.use((req,res)=>{
    res.status(404).sendFile(__dirname + '/pagenotfound.html')
})

app.listen(4141, () => {
    console.log('Server created..')
})