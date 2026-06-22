import express from 'express'
const app = express();

app.use(express.urlencoded({extended:true}))

app.get('/', (req, res) =>{
    res.render('index.ejs')
})

app.post('/form-submit', (req, res) =>{
    console.log(req.body)
    res.json({
         success: true,
        message: 'Your form is submitted successfully...!'
       
    })
})

const port = 3000
app.listen(port, () => {
    console.log(`Your server is running on the port ${port}`)
})