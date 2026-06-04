const Payment = require("../models/Payment");

// GET ALL PAYMENTS

exports.getPayments = async (req, res) => {

    try {

        const payments = await Payment.find()
            .populate({
                path: "bookingId",
                populate: [
                    {
                        path: "vehicleId"
                    },
                    {
                        path: "slotId"
                    }
                ]
            })
            .sort({ createdAt: -1 });

        return res.status(200).json({

            success: true,

            data: payments
        });

    } catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message
        });
    }
};




exports.getDateWisePayments = async (req, res) => {

  try {

    const range = req.query.range || "7";

    const startDate = new Date();

    startDate.setDate(
      startDate.getDate() - Number(range)
    );

    const payments =
      await Payment.aggregate([

        {
          $match: {
            createdAt: {
              $gte: startDate
            }
          }
        },

        {
          $group: {

            _id: {
              $dateToString: {
                format: "%Y-%m-%d",
                date: "$createdAt"
              }
            },

            totalAmount: {
              $sum: "$amount"
            }
          }
        },

        {
          $sort: {
            _id: 1
          }
        },

        {
          $project: {

            _id: 0,

            date: "$_id",

            amount: "$totalAmount"
          }
        }
      ]);

    return res.status(200).json({

      success: true,

      data: payments
    });

  } catch (error) {

    return res.status(500).json({

      success: false,

      message: error.message
    });
  }
};