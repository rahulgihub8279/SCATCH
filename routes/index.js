import express from "express";
import isLoggedin from "../middlewares/isLoggedin.js";
import productModel from "../models/product_model.js";
import userModel from "../models/user_model.js";
const router = express.Router();

router.get("/", (req, res) => {
  let error = req.flash("error");
  res.render("index", { error, loggedin: false });
});

router.get("/shop", isLoggedin, async (req, res) => {
  const products = await productModel.find();
  let success = req.flash("success");
  res.render("shop", { products, success });
});

router.get("/addtocart/:productid", isLoggedin, async (req, res) => {
  let user = await userModel.findOne({ email: req.user.email });
  user.cart.push(req.params.productid);
  await user.save();
  req.flash("success", "added to cart");
  res.redirect("/shop");
});

router.get("/cart/", isLoggedin, async (req, res) => {
  let user = await userModel.findOne({ email: req.user.email }).populate("cart")
  res.render("cart",{user});
});

export default router;
 