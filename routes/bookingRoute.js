const express = require('express');

const router = express.Router();

const {
    vehicleEntry,
    vehicleExit,
    getBookings
} = require('../controllers/bookingController');


// VEHICLE ENTRY
router.post('/entry', vehicleEntry);


// VEHICLE EXIT
router.put('/exit/:bookingId', vehicleExit);


// GET ALL BOOKINGS
router.get('/all', getBookings);


module.exports = router;