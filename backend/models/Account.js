const mongoose = require('mongoose')

const accountSchema = new mongoose.Schema(
  {
    month: {
      type: String,
      required: [true, 'Please add a month'],
    },
    expenses: [
      {
        category: { type: String, required: true },
        amount: { type: Number, required: true },
      },
    ],
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Account', accountSchema)
