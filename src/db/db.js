const mongoose = require('mongoose');
const MONGO_URI = process?.env?.MONGO_URI;


const DB_Connect = async () => {
    await mongoose.connect(MONGO_URI);
}
module.exports = DB_Connect;