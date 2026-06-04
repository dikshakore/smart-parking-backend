const mongoose = require('mongoose')

const connectDB = async () => {

    try {

        const url = 'mongodb+srv://dikshakore:dikshakore05@cluster0.a4ur1p3.mongodb.net/?appName=Cluster0';

        await mongoose.connect(url)

        console.log('MongoDB Connected Successfully')

    } catch (error) {

        console.log(error.message)

    }
}

module.exports = connectDB