//Server side Rendering OR EJS
import express from 'express'

const app = express();
let products = [
    {title:'iphone', price: '100k'},
    {title:'Galaxy ultra 13 pro', price:'50k'},
    {title:'Google pixel', price:'17k'}
]

app.get('/ejs', (req,res) => {
    let name = 'Hammad'  // es m aham run time pr name aur products show krwa rahein by using EJS
    res.render('index.ejs', {name, products})
})

const port = 3000

app.listen(port, () => {
    console.log(`Server is running on the port ${port}`)
})