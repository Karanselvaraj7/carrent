import mongoose from "mongoose";
const { ObjectId } = mongoose.Schema.Types;

const bookingSchma = new mongoose.Schema({
    car: { type: ObjectId, ref: 'Car', required: true },
    user: { type: ObjectId, ref: 'User', required: true },
    owner: { type: ObjectId, ref: 'User', required: true },
    pickupDate: { type: Date, required: true },
    returnDate: { type: Date, required: true },
    status: { type: String, emun: ["pending", "confirmed", "canceled"], default: "pending" },
    price: { type: Number, required: true },
},{
     timestamps: true 
});

const Booking = mongoose.model('Booking', bookingSchma);

export default Booking;
