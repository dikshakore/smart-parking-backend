const express = require('express')

const router = express.Router()

const {
    activeVehicleAggregation,
    parkingDurationAggregation,
    dailyRevenueAggregation
} = require('../controllers/analyticsController')


router.get('/active-vehicles', activeVehicleAggregation)



router.get('/parking-duration', parkingDurationAggregation)


router.get('/daily-revenue', dailyRevenueAggregation)

module.exports = router