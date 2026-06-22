import express from 'express'
import mongoose from 'mongoose'
import multer from 'multer'
import path from 'path'


const app = express()

app.use(express.urlencoded({extended: true}));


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


//rendering login file
app.get('/', (req, res) =>{
    res.render('login.ejs', {url: null})
})

//rendering register file
app.get('/register', (req, res) =>{
    res.render('register.ejs', {url: null})
})

const storage = multer.diskStorage({
    // destination: './public/uploads',
    filename: function(req, file, cb){
        const uniqueSuffix = Date.now() + path.extname(file.originalname);
        cb(null, file.fieldname + "-" + uniqueSuffix)
    }
})

const upload = multer({
    storage: storage
})

const userSchema = new mongoose.Schema ({
    name: String,
    email: String,
    password: String,
    filename: String,
    public_id: String,
    imageUrl: String
})

const User = mongoose.model("cloudinary", userSchema)

app.post('/register', upload.single('file'), async(req, res) => {
    const file = req.file.path
    const{ name, email, password } = req.body

    const cloudinaryRes = await cloudinary.uploader.upload(file, {
        folder: "NodeJs_Mastery_Course"
    })

    // Creating user
    const db = await User.create({
        name,
        email,
        password,
        filename: file.originalname,
        public_id: cloudinaryRes.public_id,
        imgUrl: cloudinaryRes.secure_url,
    })
    res.redirect('/')

    // res.render('register.ejs', {url: cloudinaryRes.secure_url})
    // res.json({
    //     message: 'File Uploaded',  cloudinaryRes
    //      })
})

app.post('/login', async (req, res) => {
    console.log("printing the body", req.body)
    const { email, password } = req.body

    let user = await User.findOne({email})
    if(!user){
        res.render('login.ejs')
    }else if (user.password != password){
        res.render('login.ejs')
    }else{
        res.render('profile.ejs', {user})
    }
})
const port = 3000
app.listen(port, () => {
    console.log(`Your server is running on the port${port}`)
})