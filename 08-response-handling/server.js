import express from 'express'
import path from 'path'

const app = express();

const products =[
    {title: 'iphone-15', price:'150000'},
    {title: 'galaxy AO2S', price: '25000'},
    {title: 'Google pixel', price: '40000'}
]

app.get('/products', (req, res) => {
    res.json({
        message:'fetched all products',
        products:products,
        success:true
    })
});

app.get('/html', (req, res) => {
    res.send('<h1>you are sending html</h1>')
})

app.get ('/htmlfile', (req,res) => {
    const dir = path.resolve();
    console.log("my path =", dir)

    const url = path.join(dir, '/index.html')

    console.log("full path = ", url)
    res.sendFile(url)
})

const port = 3000
app.listen(port, () => {
    console.log(`Your server is running on the port ${port}`)
})