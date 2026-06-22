import express from 'express'
import mongoose from 'mongoose'
import bodyParser from 'express'
import userRouter from './routes/user.js'
import productRouter from './routes/product.js'
import cartRouter from './routes/cart.js'
import { config } from 'dotenv'

const app = express()
app.use(bodyParser.json())

//.env setup
config({path: '.env'})

//user router
app.use('/api/user', userRouter)

//product router
app.use('/api/product', productRouter)

//cart router
app.use('/api/cart', cartRouter)
//home router
app.get('/', (req, res) =>{
    res.json({message: "This is the home route working"})
})


mongoose.connect(process.env.MONGO_URI,
    {
        dbName: "NodeJs_Mastery_Course_E_Commerce_API",
    }
)
.then(() => console.log("MongoDb Connected...!"))
.catch((err) => console.log(err));

const port = process.env.PORT
app.listen(port, () => {
    console.log(`Your server is running on the port ${port}`)
})