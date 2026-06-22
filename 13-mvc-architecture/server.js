import express from 'express'
import mongoose from 'mongoose'
import {User} from './Models/User.js'

const app = express()

app.use(express.urlencoded({ extended: true }))

mongoose.connect("mongodb+srv://hailuomonu_db_user:xkHJvXAhyfNY3IdL@cluster0.i3uti3g.mongodb.net/",
    {
        dbname: "Mastery_Course",
    }
).then(() => console.log("MOngoDb Connected...!")).catch((err) => console.log(err))

app.get('/', (req, res) => {

    res.render('index.ejs')
})
app.post("/form-submit", async (req, res) => {
    console.log("getting the data from body ", req.body);

    try {
        let user = await User.create(req.body);

        res.json({
            message: "User created successfully...!",
            success: true,
            Newuser: user
        });

    } catch (error) {
        res.json({
            message: error.message
        })
    }

})


const port = 10000
app.listen(port, () => {
    console.log(`Your server is running on the port ${port}`)
})