import mongoose from 'mongoose'
import { type } from 'os'
import { stringify } from 'querystring'

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        require: true
    },
    email:{
        type: String,
        require: true
    },
    password:{
        type: String,
        require: true
    },
    createdAt:{
        type: Date,
        default: Date.now
    }
})

export const User = mongoose.model('User', userSchema)