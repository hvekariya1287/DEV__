// const http = require('http')

// const app = http.createServer((req,res)=>{
//     res.writeHead(200,{'content-type': 'text-plain'})
//     res.end('node.js server')
// })

// app.listen(4000,()=>{
//     console.log('server created succesfully');
// })






// const http = require('http')
// const { json } = require('stream/consumers')
// const app = http.createServer((req, res) => {
//     res.writeHead(200, { 'content-type': 'text-plain' })
//     const data = {
//         Name: 'xyz',
//         Age: '12',
//         Add: 'dfghjkl;'
//     }
//     res.end(JSON.stringify(data));
// })

// app.listen(4000, () => {
//     console.log('server crerated succesfully !')
// })









// const http = require('http')

// const app = http.createServer((req,res)=>{

//     if(req.url == '/'){
//         res.writeHead(200,{'content-type': 'text/plain'})
//         res.end('Home Page')
//     }
//     else if(req.url == '/about'){
//         res.writeHead(200,{'content-type': 'text/plain'})
//         res.end('About Page')
//     }
//     else if(req.url == '/blog'){
//         res.writeHead(200,{'content-type': 'text/plain'})
//         res.end('Blog Page')
//     }
//     else if(req.url == '/contact'){
//         res.writeHead(200,{'content-type': 'text/plain'})
//         res.end('Contact Page')
//     }
// else {
// res.writeHead(404, { "content-type": 'text/plain' })
// res.end('Error')
// }
// })

// app.listen(4444 ,()=>{
//     console.log('server created succesfully')
// })




// const http = require('http')
// const data = require('./userdata.json')

// const app = http.createServer((req,res)=>{
//     res.writeHead(200,{'content-type': 'text-plain'})
//     res.end(JSON.stringify(data));
// })

// app.listen(4000,()=>{
//     console.log('server created succesfully');
// })



// const http = require('http')
// const data = require('./userdata.json')

// const app = http.createServer((req,res)=>{
//     res.writeHead(200, {'content-type': 'text/plain'})
//     res.end(JSON.stringify(data));
// })

// app.listen(4422 , ()=>{
//     console.log('Server Created Succesfully !')
// })



const http = require('http')
const app = http.createServer((req, res) => {
    if (req.url == '/') {
        res.writeHead(200, { "content-type": 'text/plain' })
        res.end('Home Page...')
    }
    else if (req.url == '/about') {
        res.writeHead(200, { "content-type": 'text/plain' })
        res.end('About Page ...')
    }
    else if (req.url == '/blog') {
        res.writeHead(200, { "content-type": 'text/plain' })
        res.end('Blog Page ...')
    }
    else if (req.url == '/contact') {
        res.writeHead(200, { "content-type": 'text/plain' })
        res.end('Contact Page ...')
    }
    else {
        res.writeHead(404, { "content-type": 'text/plain' })
        res.end('Error')
    }
})

app.listen(4433, () => {
    console.log('SSC')
})
