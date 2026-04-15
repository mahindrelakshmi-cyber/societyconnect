const express = require('express')
const router = express.Router()
const { getAccounts, createAccount } = require('../controllers/accountController')
const { protect } = require('../middleware/authMiddleware')
const { adminOnly } = require('../middleware/adminMiddleware')

router.get('/', protect, getAccounts)
router.post('/', protect, adminOnly, createAccount)

module.exports = router
