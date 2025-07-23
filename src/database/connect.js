const mongoose = require('mongoose');

const connectToDatabase = async () => {
    try {
        await mongoose.connect(
            `mongodb+srv://${process.env.MONGODB_USERNAME}:${process.env.MONGODB_PASSWORD}@cluster-v1.3fevprf.mongodb.net/?retryWrites=true&w=majority&appName=Cluster-v1`
        );
        console.log('✅ Sucessefuly Database Connect');
    } catch (error) {
        console.log(' ❌ Error to Connect the Database:', error);
    }
};

module.exports = connectToDatabase