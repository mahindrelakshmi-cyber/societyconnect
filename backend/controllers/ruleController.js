const Rule = require('../models/Rule')

const getRules = async (req, res) => {
  try {
    let rules
    if (req.query.search) {
      rules = await Rule.find({ $text: { $search: req.query.search } }).sort({ createdAt: -1 })
    } else {
      rules = await Rule.find().sort({ createdAt: -1 })
    }
    res.json({ success: true, data: rules })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

const createRule = async (req, res) => {
  const { title, content, category } = req.body
  try {
    const rule = await Rule.create({ title, content, category })
    res.status(201).json({ success: true, data: rule })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

module.exports = { getRules, createRule }
