import { Url } from '../Models/Url.js'
import shortid from 'shortid'

export const shortUrl = async (req, res) => {
    const longUrl = req.body.longUrl
    const shortCode = shortid.generate();

const shortUrl= `http://localhost:3000/${shortCode}`

//save to database
const newUrl = new Url({shortCode, longUrl})
await newUrl.save()

console.log("short saved =", newUrl)
res.render('index.ejs', {shortUrl})
}

export const getoriginalUrl = async (req, res) => {
    const shortCode = req.params.shortCode

    //find on database
    const originalUrl = await Url.findOne({shortCode})

    if (shortCode){
        res.redirect(originalUrl.longUrl)
    }else{
        res.json({
            message: "Invalid Shortcode"
        })
    }
}