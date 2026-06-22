import http from 'http'

const server = http.createServer((req, res) => {
    res.end (`you request on the server on ${port}` )
});

const port = 1000
server.listen(port, () => console.log(`Your server is runig on ${port}`))