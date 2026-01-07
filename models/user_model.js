import mongoose from "mongoose"; 

const userSchema = mongoose.Schema({
  fullname: { type: String },
  email: { type: String },
  password: { type: String },
  contact: { type: Number },
  isadmin: { type: Boolean },
  picture: { type: String },
  cart: {
    type: Array,
    default: [],
  },
  orders: {
    type: Array,
    default: [],
  },
});

export default mongoose.model("user", userSchema);
