import express from "express";
const router = express.Router();
import Product from "../models/Product.js";

router.get("/products",async (req,res)=>{
     try {
        const products = await Product.find();
        res.status(200).json(products);
     } catch (err) {
        res.status(500).json({ message: err.message });
     }
})


export default router;