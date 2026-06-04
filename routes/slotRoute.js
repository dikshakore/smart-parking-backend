const express = require('express')

const router = express.Router()

const {
    createSlot,
    getSlots,
    availableSlots,
    updateSlotStatus,
     deleteSlot
} = require('../controllers/slotController')


// CREATE SLOT
router.post('/create', createSlot)


// GET ALL SLOTS
router.get('/all', getSlots)


// GET AVAILABLE SLOTS
router.get('/available', availableSlots)


// UPDATE SLOT STATUS
router.put('/update/:id', updateSlotStatus)


router.delete("/delete/:id", deleteSlot);

module.exports = router