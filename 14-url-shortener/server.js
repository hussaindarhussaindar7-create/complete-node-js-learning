import express from 'express'
import mongoose from 'mongoose'
import { shortUrl } from './Controllers/Url.js';
import { getoriginalUrl } from './Controllers/Url.js';
const app = express()

app.use(express.urlencoded({extended: true}))
mongoose.connect(
   "mongodb+srv://hailuomonu_db_user:xkHJvXAhyfNY3IdL@cluster0.i3uti3g.mongodb.net/",{
    dbName: "Nodejs_Mastery_Course" 
   }
   
).then(()=> console.log("MongoDb Connected Successfully...!"))
.catch((err) => console.log(err));

app.get('/', (req,res) => {
    res.render('index.ejs', {shortUrl: null})
})

app.post('/short', shortUrl)

//redirect to original url using short code :- dynamic routing
app.get('/:shortCode', getoriginalUrl)


const port = 3000
app.listen(port, () => console.log(`Your Server is running on the port ${port}`));