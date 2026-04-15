const Complaint = require('../models/Complaint')

const getComplaints = async (req, res) => {
  try {
    let complaints
    if (req.user.role === 'admin') {
      complaints = await Complaint.find().populate('submittedBy', 'name email').sort({ createdAt: -1 })
    } else {
      complaints = await Complaint.find({ submittedBy: req.user._id }).sort({ createdAt: -1 })
    }
    res.json({ success: true, data: complaints })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

const createComplaint = async (req, res) => {
  const { title, description, category } = req.body
  try {
    const complaint = await Complaint.create({
      title,
      description,
      category,
      submittedBy: req.user._id,
    })
    res.status(201).json({ success: true, data: complaint })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

const updateComplaintStatus = async (req, res) => {
  try {
    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    )
    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' })
    }
    res.json({ success: true, data: complaint })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

const deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findByIdAndDelete(req.params.id)
    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' })
    }
    res.json({ success: true, message: 'Complaint deleted' })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

module.exports = { getComplaints, createComplaint, updateComplaintStatus, deleteComplaint }
