import express from "express";
const router = express.Router();

router.get("/", (req, res) => {
  res.send("owners route");
});

export default router;
