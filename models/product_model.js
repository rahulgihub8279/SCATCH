import mongoose from "mongoose";

const productSchema = mongoose.Schema({
  image: { type: String },
  name: { type: String },
  price: { type: Number },
  discount: { type: Number, default: 0 },
  bgcolor: { type: String },
  panelcolor: { type: String },
  textcolor: { type: String },
});

export default mongoose.model("product", productSchema);
