const Slot = require('../models/Slot')
const Booking = require('../models/Booking')
const Payment = require('../models/Payment')
const Vehicle = require('../models/Vehicle')

// Booking a slot -> POST
exports.vehicleEntry =  async (req,res)=>{
    try{

        const{vehicleId} = req.body
        const vehicle = await Vehicle.findById(vehicleId)
        if(!vehicle){
            return res.status(404).json({
                success:false,
                message:'Vehicle not found !!'
            })
        }
        const activeBooking = await Booking.findOne({
            vehicleId,
            status:"ACTIVE"
        })
        if(activeBooking){
            return res.status(400).json({
                success:false,
                message:'Vehicle already parked !!'
            })
        }
        // Creating the new slot from parking area
        const slot = await Slot.findOne({
            slotType:vehicle.vehicleType,
            status:"AVAILABLE"

        })
        if(!slot){
            return res.status(404).json({
                success:false,
                message:'No slot available !!'
            })
        }
        slot.status = "OCCUPIED"
        await slot.save()

        const booking = await Booking.create({
            vehicleId,
            slotId:slot._id
        })
        return res.status(201).json({
            success:true,
            message:'Vehicle parked successfully !!',
            data:booking
        })

    }catch(error){
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}


  



exports.vehicleExit = async (req, res) => {

    try {

        const { bookingId } = req.params;

        const booking = await Booking.findById(bookingId)
            .populate("vehicleId")
            .populate("slotId");

        if (!booking) {

            return res.status(404).json({
                success: false,
                message: "Booking not found !!"
            });
        }

        if (booking.status === "COMPLETED") {

            return res.status(400).json({
                success: false,
                message: "Vehicle already exited !!"
            });
        }

        // EXIT TIME
        const exitTime = new Date();

        // TOTAL HOURS
        const totalMilliseconds =
            exitTime - booking.entryTime;

        const totalHours = Math.ceil(
            totalMilliseconds / (1000 * 60 * 60)
        );

        // PAYMENT CALCULATION
        let amount = 50;

        if (totalHours > 2) {

            amount += (totalHours - 2) * 20;
        }

        // UPDATE BOOKING
        booking.exitTime = exitTime;

        booking.totalHours = totalHours;

        booking.status = "COMPLETED";

        await booking.save();

        // UPDATE SLOT STATUS
        const slot = await Slot.findById(
            booking.slotId._id
        );

        if (slot) {

            slot.status = "AVAILABLE";

            await slot.save();
        }

        // CREATE PAYMENT
        const payment = await Payment.create({

            bookingId: booking._id,

            amount,

            paymentMethod: "UPI"
        });

        return res.status(200).json({

            success: true,

            message: "Vehicle exited successfully !!",

            data: {

                bookingId: booking._id,

                vehicleNumber:
                    booking.vehicleId.vehicleNumber,

                slotNumber:
                    booking.slotId.slotNumber,

                entryTime:
                    booking.entryTime,

                exitTime,

                totalHours,

                amount,

                paymentStatus: "PAID"
            }
        });

    } catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message
        });
    }
};







exports.getBookings = async (req, res) => {

    try {

        const bookings = await Booking.find()
            .populate("vehicleId")
            .populate("slotId")
            .sort({ createdAt: -1 });

        return res.status(200).json({

            success: true,

            data: bookings
        });

    } catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message
        });
    }
};