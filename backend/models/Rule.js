const mongoose = require('mongoose')

const ruleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a title'],
    },
    content: {
      type: String,
      required: [true, 'Please add content'],
    },
    category: {
      type: String,
      required: [true, 'Please add a category'],
    },
  },
  { timestamps: true }
)

ruleSchema.index({ title: 'text', content: 'text' })

module.exports = mongoose.model('Rule', ruleSchema)
