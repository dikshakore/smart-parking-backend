const express = require("express");

const router = express.Router();

const {
    getPayments,
    getDateWisePayments
} = require("../controllers/paymentController");

// GET PAYMENTS
router.get("/all", getPayments);

router.get("/graph", getDateWisePayments);

module.exports = router;