const express = require('express')
const router = express.Router()
const { getRules, createRule } = require('../controllers/ruleController')
const { protect } = require('../middleware/authMiddleware')
const { adminOnly } = require('../middleware/adminMiddleware')

router.get('/', protect, getRules)
router.post('/', protect, adminOnly, createRule)

module.exports = router
