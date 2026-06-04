const mongoose = require('mongoose')

const bookingSchema = new mongoose.Schema({
    vehicleId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"vehicle"
    },
    slotId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'slots'
    },
    entryTime:{
        type:Date,
        default:Date.now
    },
    exitTime:{
        type:Date
    },
    totalHours:{
        type:Number
    },
    status:{
        type:String,
        enum:['ACTIVE','COMPLETED'],
        default:'ACTIVE'
    }
},{ timestamps:true })

bookingSchema.index({
    vehicleId:1,
    status:1

})


module.exports = mongoose.model('booking',bookingSchema)    