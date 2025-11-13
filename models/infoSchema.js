const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const infoSchema = new Schema({
    firstName: String,
    lastName: String,
    email: String,
    mobileNumber: Number,
    age: Number,
    country: String,
    gender: String

} , {timestamps : true});

const Info = mongoose.model('Info', infoSchema);
module.exports = Info;