const http = require('http')
const fs = require('fs')
const path = require('path')

const app = http.createServer((req, res) => {

    if (req.url == '/') {
        const filepath = path.join(__dirname, 'home.html')

        fs.readFile(filepath, (err, data) => {
            if (err) {
                res.writeHead(500, { "content-type": "text/plain" })
                res.end('html file is not loading')
            }
            res.writeHead(200, { "content-type": 'text/html' })
            res.end(data);
        })
    }
    else {
        res.writeHead(404, { "content-type": "text/plain" })
        res.end('404 : not found')
    }
})

app.listen(3000,()=>{
    console.log('success.. server at http://localhost:3000')
})