import http from 'http'

const server = http.createServer((req,res) => {
    console.log(req.url)
    // res.end('<h1>your request is running</h1>');
    if (req.url === '/hussain'){
        res.end("Hi")
    }else{
       res.end("good bye")
    }
});

const port = 5000
server.listen(port, () => {
    console.log(`Your server is running on the ${port}`)
})
