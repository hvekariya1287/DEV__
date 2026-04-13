const http = require('http')
const fs = require('fs')
const path = require('path')
const PORT = 3300

const server = http.createServer((req, res) => {

    let filepath = '/home.html'

    if (req.url === '/') {
        filepath = '/home.html'
    }
    else if (req.url === '/about') {
        filepath = '/about.html'
    }
    else if (req.url === '/contact') {
        filepath = '/contact.html'
    }
    else {
        filepath = '/pagenotfound.html'
    }

    const absolutePath = path.join(__dirname, filepath)

    fs.readFile(absolutePath, (err, data) => {
        if (err) {
            res.writeHead(404, { "content-type": "text/html" })
            res.end('404 not found')
        }
        else {
            res.writeHead(200, { "content-type": "text/html" })
            res.end(data)
        }
    })
})

server.listen(PORT,()=>{
    console.log(`success.. server at http://localhost:${PORT}`)
})