// schema 
const mongoose = require ('mongoose');
const validator = require ('validator');
const bcypt = require ('bcryptjs');
const jwt = require ('jsonwebtoken');
const crypto = require ('crypto');

//step 1: create schema

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true,"please enter your name"],
        maxLength: [30,"name cannot exceed 30 characters"]
    },
    email: {
        type: String,
        required: [true,"please enter your email"],
        unique: true,
        lowercase: true,
        validate: [validator.isEmail,"please enter valid email address"]
    },
    password: {
        type: String,
        required: [true,"please enter your password"],
        minLength: [6,"password should be greater than 6 characters"],
        select: false
    },
    passwordconfirm: {
        type: String,
        required: [true,"please confirm your password"],
        validate: {
            validator:function(v) {
                return v === this.password;
            },
            msg: "password does not match"
        }
    },
    phone:{
        type: String,
        required: [true,"please enter your phone number"],
        match: [/^[0-9]{10}$/, "please enter valid phone number"]
    },
    role: {
        type: String,
        enum: ["user","admin"],
        default: "user"
    },
    avatar: {
        pulic_id: String,
        url: String
    },

    passwordchangedAt: Date,
    passwordREs
})