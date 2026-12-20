import logger from "@/config/logger";
import { creator } from "@/models/creator.model";
import { product } from "@/models/product.model";
import { post } from "@/models/post.model";
import { BAD_REQUEST, NOT_FOUND, OK } from "@/utils/status";
import mongoose from "mongoose";
import { BRAND } from "zod/v3";
import { user } from "@/models/user.model";

export const fetchPosts = async (req: GlobalRequest, res: GlobalResponse, next: GlobalNextFunction) => { 
    try {
        const { page, filter } = req.query as unknown as { page: number, filter: string };

        const limit = 50;

        const offset = (Number(page) - 1) * limit;

        let posts;

        // how to fetch following and trending
        if (filter === "following") {
            posts = await post
                .find({ user: req.id })
                .skip(offset)
                .limit(limit)
                .sort({ createdAt: -1 })
                .select("-reason -__v")
                .lean();
        } else if (filter === "trending") {
            posts = await post
                .find({ user: req.id })
                .skip(offset)
                .limit(limit)
                .sort({ createdAt: 1 })
                .select("-reason -__v")
                .lean();
        } else if (filter === "new") {
            posts = await post
                .find()
                .skip(offset)
                .limit(limit)
                .sort({ createdAt: -1 })
                .select("-reason -__v")
                .lean();
        } else if (filter === "brands") {
            posts = await product
                .find()
                .skip(offset)
                .limit(limit)
                .sort({ createdAt: -1 })
                .select("-reason -__v")
                .lean();
        } else {
            posts = await post
                .find()
                .skip(offset)
                .limit(limit)
                .sort({ createdAt: -1 })
                .select("-reason -__v")
                .lean();
        }

        res.status(OK).json({ posts });
    } catch (error) { 
        next(error);
    }
}

export const likePost = async (req: GlobalRequest, res: GlobalResponse, next: GlobalNextFunction) => {
    try {
        const { postId, filter } = req.query as unknown as { postId: string, filter?: string };

        const id = req.id!;

        let postToLike;

        if (filter === "brands") {
            postToLike = await product.findById(postId);
        } else { 
            postToLike = await post.findById(postId);
        }

        if (!postToLike) {
            res.status(NOT_FOUND).json({ message: "Post not found" });
            return;
        }

        // Check if user has already liked the post
        const isLiked = postToLike.likes.includes(id);

        if (isLiked) {
            // Unlike the post
            postToLike.likes = postToLike.likes.filter((likeId: mongoose.Types.ObjectId) => likeId !== new mongoose.Types.ObjectId(id));
        } else {
            // Like the post
            postToLike.likes.push(new mongoose.Types.ObjectId(id));
        }

        await postToLike.save();

        res.status(OK).json({ message: "Post liked/unliked successfully" });
    } catch (error) { 
        next(error);
    }
}

export const addOutfitToCart = async (req: GlobalRequest, res: GlobalResponse, next: GlobalNextFunction) => { 
    try {
        const { items } = req.body as { items: mongoose.Types.ObjectId[] };

        const id = req.id!;

        if (items.length === 0) {
            res.status(NOT_FOUND).json({ message: "No items to add to cart" });
            return;
        }

        // Assuming you have a Cart model and a method to add items to the cart
        const userCart = await user.findById(id).select("cart");
        if (!userCart) {
            res.status(BAD_REQUEST).json({ error: "id on request is not valid" });
            return;
        }

        for (const itemId of items) { 
            if (userCart.cart.includes(itemId)) {
                continue
            }

            const itemExists = await product.findById(itemId);
            if (!itemExists) continue;

            userCart.cart.push(itemId);
        }

        
    } catch (error) { 
        next(error);
    }
}

export const savePost = async (req: GlobalRequest, res: GlobalResponse, next: GlobalNextFunction) => { 
    try {
        const postId = req.params.postId;

        const id = req.id!;

        const postToSave = await post.findById(postId);

        if (!postToSave) {
            res.status(NOT_FOUND).json({ message: "Post not found" });
            return;
        }

        // Check if user has already saved the post
        const isSaved = postToSave.savedBy.includes(id);

        if (isSaved) {
            // Unsave the post
            postToSave.savedBy = postToSave.savedBy.filter((userId: mongoose.Types.ObjectId) => userId !== new mongoose.Types.ObjectId(id));
        } else {
            // Save the post
            postToSave.savedBy.push(new mongoose.Types.ObjectId(id));
        }

        await postToSave.save();

        res.status(OK).json({ message: "Post saved/unsaved successfully" });
    } catch (error) { 
        logger.error(error);
        next(error);
    }
}

export const fashionProfile = async (req: GlobalRequest, res: GlobalResponse, next: GlobalNextFunction) => {
    try {
        const userId = req.params.userId;

        const fashionUser = await creator.findById(userId).lean();

        if (!fashionUser) { 
            res.status(NOT_FOUND).json({ error: "creator does not exists" });
            return;
        }

        // const posts = await 

        res.status(OK).json({ message: "creator fetched", creator: fashionUser });
    } catch (error) {
        logger.error(error);
        next(error);
    }
}

export const fetchProducts = async (req: GlobalRequest, res: GlobalResponse, next: GlobalNextFunction) => { 
    try {
        const { isCreator, userId } = req.query as unknown as { isCreator: boolean; userId: string };

        if (isCreator) { 

        }

        const products = await product.findMany({});

        // cache to redis

        res.status(OK).json({ message: "products fetched successfully", products });
    } catch (error) {
        logger.error(error);
        next(error);
    }
}
