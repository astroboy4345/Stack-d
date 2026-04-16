import express from "express";
import Product from "../models/Product.js";
import upload from "../middleware/multer.js";

const router = express.Router();

router.post("/sell", upload.array("image", 10), async (req, res) => {
  try {
    const body = req.body;
    const category = body.category;

    const categoryData = {};

    Object.keys(body).forEach(key => {
      if (key.startsWith(category + ".")) {
        const field = key.split(".")[1];
        categoryData[field] = body[key];
      }
    });

    if (req.files && req.files.length > 0) {
      categoryData.image = req.files.map(file => file.path);
    }


    const product = await Product.create({
      title: body.title,
      campus: body.campus,
      college: body.college,
      collegeCity: body.collegeCity,
      collegeState: body.collegeState,
      country: body.country,
      category,
      [category]: categoryData
    });

    res.status(201).json(product);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

export default router;