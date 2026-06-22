import express from 'express'
import mongoose from 'mongoose'
import multer from 'multer'
import path from 'path'


const app = express()

import {v2 as cloudinary} from 'cloudinary';

cloudinary.config({
  cloud_name: 'dqnfwhkx0',
  api_key: '392916656856244',
  api_secret: 'oKOFON0PhKymeCp8B1fglMA2p9Q'
});

mongoose.connect(
   "mongodb+srv://hailuomonu_db_user:xkHJvXAhyfNY3IdL@cluster0.i3uti3g.mongodb.net/",{
    dbName: "Nodejs_Mastery_Course" 
   }
   
).then(()=> console.log("MongoDb Connected Successfully...!"))
.catch((err) => console.log(err));


//rendering the ejs file
app.get('/', (req, res) =>{
    res.render('index.ejs', {url: null})
})

const storage = multer.diskStorage({
    destination: './public/uploads',
    filename: function(req, file, cb){
        const uniqueSuffix = Date.now() + path.extname(file.originalname);
        cb(null, file.fieldname + "-" + uniqueSuffix)
    }
})

const upload = multer({
    storage: storage
})

const imageSchema = new mongoose.Schema ({
    filename: String,
    public_id: String,
    imageUrl: String
})

const File = mongoose.model("cloudinary", imageSchema)

app.post('/upload', upload.single('file'), async(req, res) => {
    const file = req.file.path

    const cloudinaryRes = await cloudinary.uploader.upload(file, {
        folder: "NodeJs_Mastery_Course"
    })

    // save to database
    const db = await File.create({
        filename: file.originalname,
        public_id: cloudinaryRes.public_id,
        imgUrl: cloudinaryRes.secure_url,
    })

    res.render('index.ejs', {url: cloudinaryRes.secure_url})
    // res.json({
    //     message: 'File Uploaded',  cloudinaryRes
    //      })
})
const port = 3000
app.listen(port, () => {
    console.log(`Your server is running on the port${port}`)
})