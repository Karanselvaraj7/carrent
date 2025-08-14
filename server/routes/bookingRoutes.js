import exprees from "express"
import { changeBookingStatus, checkAvailabilityOfCar, createBooking, getOwnerBookings, getUserBooking } from "../contollers/bookingController.js";
import { protect } from "../middleware/auth.js";


const bookingRoutes = exprees.Router();

bookingRoutes.post('/check-availability', checkAvailabilityOfCar)
bookingRoutes.post('/create', protect, createBooking)
bookingRoutes.get('/user', protect, getUserBooking)
bookingRoutes.get('/owner', protect, getOwnerBookings)
bookingRoutes.post('/chagestatus', protect, changeBookingStatus)

export default bookingRoutes