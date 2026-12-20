import mongoose from "mongoose"

const cartSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    qty: {
        type: Number,
        default: 1
    },
    itemImg: {
        type: String,
        required: true
    },
    itemId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "products"
    }
}, { timestamps: true });

export const cart = mongoose.model("carts", cartSchema);