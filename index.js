const express = require('express')
const cors = require('cors')

const connectDB = require('./utils/db')

const vehicleRoutes = require('./routes/vehicleRoute')
const slotRoutes = require('./routes/slotRoute')
const bookingRoutes = require('./routes/bookingRoute')
const analyticsRoutes = require('./routes/analyticsRoute')
const paymentRoutes = require('./routes/paymentRoute')
const app = express()

app.use(express.json())

app.use(cors())

connectDB()

app.use('/api/vehicle', vehicleRoutes)

app.use('/api/slot', slotRoutes)

app.use('/api/booking', bookingRoutes)

app.use('/api/analytics', analyticsRoutes)

app.use('/api/payment', paymentRoutes)

app.get('/', (req,res)=>{

    res.send('Parking Backend Running')
})

const PORT = 5000

app.listen(PORT, ()=>{

    console.log(`Server running on ${PORT}`)
})