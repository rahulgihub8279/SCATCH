import mongoose from "mongoose";

const productSchema = mongoose.Schema(
  {
    image: { type: Buffer, required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    bgcolor: { type: String, default: "zinc-300" },
    panelcolor: { type: String, default: "grey-400" },
    textcolor: { type: String, default: "black" },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("product", productSchema);
