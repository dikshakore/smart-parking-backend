const express = require('express')

const router = express.Router()

const {
    addVehicle,
    getVehicles,
    getVehicleById,
    updateVehicle,
    deleteVehicle
} = require('../controllers/vehicleController')


// POST
router.post('/add', addVehicle)

// GET ALL
router.get('/all', getVehicles)

// GET SINGLE
router.get('/:id', getVehicleById)

// UPDATE
router.put('/update/:id', updateVehicle)

// DELETE VEHICLE
router.delete('/delete/:id', deleteVehicle)


module.exports = router