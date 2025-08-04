const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    stock: {
      type: String,
      required: true,
      min: 0,
    },
    type_animal: {
      type: String,
      required: true,
      enum: ["dog", "cat", "bird", "fish", "rodent"],
    },
    category: {
      type: String,
      required: true,
      enum: ["food", "toys", "accessory", "hygiene", "medicine"],
    },
    image_url: {
      type: String,
      required: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("product", productSchema);
