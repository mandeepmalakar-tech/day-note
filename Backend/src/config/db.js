// Connect to MongoDB
const mongoose = require('mongoose');
const connectDB = async () => {
    try {
        if(!process.env.MONGO_URI){
            console.log(`Critical Error: MONGO_URL is not defined in environment variables.`);
            process.exit(1);
        }
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected successfully at: ${conn.connection.host}`);
    } catch (error) {
        console.error(`MongoDB Connection Failed.`, error.message)
        process.exit(1);
    }
};

module.exports = connectDB;


