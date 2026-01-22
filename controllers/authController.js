import userModel from "../models/user_model.js"; 
import bcrypt from "bcrypt";
import generateToken from "../utils/generateToken.js";

//* ================= REGISTER =================
export const registerUser = async (req, res) => {
  try {
    const { fullname, email, password } = req.body;
    let user = await userModel.findOne({ email: email });
    if (user) return res.status(401).send("user already exist with same email");
    bcrypt.genSalt(10, (err, salt) => {
      bcrypt.hash(password, salt, async (err, hash) => {
        if (err) return res.send(err.message);
        else {
          const user = await userModel.create({
            email,
            password: hash,
            fullname,
          });
          let token = generateToken(user);
          res.cookie("token", token);
          res.send(user);
        }
      });
    });
  } catch (err) {
    res.send(err.message);
  }
};

//* ================= LOGIN =================
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) {
      req.flash("error", "Invalid email or password");
      return res.redirect("/");
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      req.flash("error", "Invalid email or password");
      return res.redirect("/");
    }
    const token = generateToken(user);
    res.cookie("token", token);
    res.redirect("/shop");
  } catch (err) {
    req.flash("error", "server error !");
    res.redirect("/");
  }
};

//* ================= LOGOUT =================

export const logoutUser = async (req, res) => {
  res.cookie("token", "");
  res.redirect("/");
};
