import express from 'express'
import path from 'path'

const app = express();

app.use(express.static(path.join(path.resolve(), 'public')))
app.get ('/staticfile', (req,res) => {
    res.render('index.ejs')

})

const port = 3000
app.listen (port, () => {
    console.log(`Your server is running on the port ${port}`)
})