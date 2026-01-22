import express from "express";
import ownerModel from "../models/owner_model.js";
import dotenv from "dotenv";
dotenv.config();
const router = express.Router();

router.get("/", (req, res) => {
  res.render("index");
});

if (process.env.NODE_ENV === "development") {
  router.post("/create", async (req, res) => {
    let owners = await ownerModel.find();
    if (owners.length > 0)
      return res.status(504).send("you dont have permission");
    let { fullname, email, password } = req.body;
    const createdOwner = await ownerModel.create({
      fullname,
      email,
      password,
    });
    res.status(201).send(createdOwner);
  });
}
router.get("/admin", (req, res) => {
  let success = req.flash("success");
  res.render("createproducts", { success });
});
export default router;
