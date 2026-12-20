import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    profileImage: {
        type: String,
        required: false
    },
    location: {
        type: String,
        required: false
    },
    bio: {
        type: String,
        required: false
    },
    following: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "users"
    }],
    likedPosts: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "posts"
    }],
    cart: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "users"
    }],
    savedPosts: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "posts"
    }],
    reviews: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "reviews"
    }]
}, { timestamps: true });

export const user = mongoose.model("users", userSchema);