const Account = require('../models/Account')

const getAccounts = async (req, res) => {
  try {
    const accounts = await Account.find().populate('uploadedBy', 'name').sort({ createdAt: -1 })
    res.json({ success: true, data: accounts })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

const createAccount = async (req, res) => {
  const { month, expenses } = req.body
  try {
    const account = await Account.create({ month, expenses, uploadedBy: req.user._id })
    res.status(201).json({ success: true, data: account })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

module.exports = { getAccounts, createAccount }
