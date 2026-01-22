import express from "express";
import upload from "../config/multer-config.js";
import productModel from "../models/product_model.js";

const router = express.Router();

router.post("/create", upload.single("image"), async (req, res) => {
  try {
    const { name, price, discount, bgcolor, panelcolor, textcolor } = req.body;
    let product = await productModel.create({
      image: req.file.buffer,
      name,
      price,
      discount,
      bgcolor,
      panelcolor,
      textcolor,
    });
    req.flash("success", "product created successfully");
    res.redirect("/owners/admin");
  } catch (err) {
    res.send(err);
  }
});

export default router;
