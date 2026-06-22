import express from 'express'
 const app = express()

 //C = Create => POST(method)
 //R = Read => POST(method)
 //U = Update => PUT(method)
 //D = Delete => DELETE(method)

 app.get('/hussain', (req, res) => {
    res.send ("this is response")
 })

 app.post('/weather', (req, res) => {
    res.send ("today weather is pleasant")
 })

 const port = 3000
 app.listen(port, () => {
    console.log(`Your server is running on the port ${port}`)
 })
 