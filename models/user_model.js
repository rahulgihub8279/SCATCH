import mongoose from "mongoose";

const userSchema = mongoose.Schema(
  {
    fullname: { type: String },
    email: { type: String },
    password: { type: String },
    contact: { type: Number },
    picture: { type: String },
    cart: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "product",
        default: [],
      },
    ],
    orders: {
      type: Array,
      default: [],
    },
  },
  {
    timestamps:true,
  }
);

export default mongoose.model("user", userSchema);
