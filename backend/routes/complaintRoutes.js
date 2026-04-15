const express = require('express')
const router = express.Router()
const { getComplaints, createComplaint, updateComplaintStatus, deleteComplaint } = require('../controllers/complaintController')
const { protect } = require('../middleware/authMiddleware')
const { adminOnly } = require('../middleware/adminMiddleware')

router.get('/', protect, getComplaints)
router.post('/', protect, createComplaint)
router.put('/:id', protect, adminOnly, updateComplaintStatus)
router.delete('/:id', protect, adminOnly, deleteComplaint)

module.exports = router
