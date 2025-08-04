const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const backetItemSchema = new Schema(
  {
    product: {
      type: Schema.Types.ObjectId,
      ref: "product",
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  { _id: false }
);

const basketSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: true,
      unique: true,
    },
    itens: [backetItemSchema],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("basket", basketSchema);
