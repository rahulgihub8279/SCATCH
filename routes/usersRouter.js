import express from "express";
const router = express.Router();
import cookieParser from "cookie-parser";
import { registerUser, loginUser, logoutUser } from "../controllers/authController.js";

router.use(cookieParser());

router.get("/", (req, res) => {
  res.render("index");
});

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/logout", logoutUser);

export default router;
