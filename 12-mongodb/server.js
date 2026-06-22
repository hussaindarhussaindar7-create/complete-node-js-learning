import express from 'express'
import mongoose from 'mongoose'
const app = express()

mongoose.connect(
    "mongodb+srv://hailuomonu_db_user:xkHJvXAhyfNY3IdL@cluster0.i3uti3g.mongodb.net/", {
        dbName:"Nodejs mastery course"
    }
).then(() => console.log("MongoDb Connected...!")).catch((err) => console.log(err))

const port = 3000
app.listen(port, () =>{
    console.log(`Your server is running on port ${port}`)
})