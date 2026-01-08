import express from "express";
const router = express.Router();
import ownerModel from "../models/owner_model.js";
import dotenv from "dotenv";
dotenv.config();

if (process.env.NODE_ENV === "development") {
  router.post("/create", async (req, res) => {
    let owners = await ownerModel.find();
    if (owners.length > 0)
      return res.status(504).send("you dont have permission");
    let { fullname, email, password } = req.body;
    const createdQwner = await ownerModel.create({
      fullname,
      email,
      password,
    });
    res.status(201).send(createdQwner);
  });
}
router.get("/", (req, res) => {
  res.send("owners route");
});
export default router;
