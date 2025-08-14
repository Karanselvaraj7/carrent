import Booking from "../models/Booking.js"
import Car from "../models/Car.js";

// 1. find car for particular date
// 1. find car for particular date
export const findavailableity = async (car, PickupDate, returnDate) => {
  try {
    const bookings = await Booking.find({
      car,
      pickupDate: { $lte: returnDate },
      returnDate: { $gte: PickupDate } 
    })
    
    return bookings.length === 0;
  } catch (error) {
    console.log("findavailableity function failed:", error);
  }
}




// 2. check available cars

export const checkAvailabilityOfCar = async (req, res) => {
    try {
        console.log("Request body:", req.body);
        const { location, pickupDate, returnDate } = req.body;

        // Validation
        if (!location || !pickupDate || !returnDate) {
            return res.status(400).json({
                success: false,
                message: "Location, pickup date, and return date are required."
            });
        }

        const cars = await Car.find({ location, isAvailable: true });

        const availableCarsPromises = cars.map(async (car) => {
            const isAvailable = await findavailableity(car._id, pickupDate, returnDate);
            return { ...car._doc, isAvailable };
        });

        let availableCars = await Promise.all(availableCarsPromises);
        availableCars = availableCars.filter(car => car.isAvailable === true);

        res.json({ success: true, cars: availableCars });

    } catch (error) {
        console.log("checkAvailabilityOfCar function failed:", error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};


// 3.create booking
export const createBooking = async (req, res)=>{
    try {
        const {car, pickupDate, returnDate} = req.body
        const {_id} = req.user;
        const isAvailable = await findavailableity(car, pickupDate, returnDate)
        if(!isAvailable){
            return res.json({ success: false, message: "the car is not available" });
        }

        const carData = await Car.findById(car);
        if (!carData) {
            return res.json({ success: false, message: "Car not found" });
        }
        const picked = new Date(pickupDate);
        const returned =  new Date(returnDate);
        const noOfDays = Math.ceil((returned - picked)/ (1000 * 60 * 60 * 24))
        const price = carData.pricePerDay * noOfDays;

        await Booking.create({car, owner: carData.owner, user: _id, pickupDate, returnDate, price})
        res.json({success: true, message: "booking created"})
    } catch (error) {
        console.log("createBooking function failed:", error.message);
        res.json({ success: false, message: error.message });
    }
}

// 4. list userbooking
export const getUserBooking = async (req, res)=>{
    try {
        const {_id} = req.user;
        const bookings = await Booking.find({ user: _id }).populate("car").sort({ createdAt: -1 }); 
        res.json({ success: true, bookings });
    } catch (error) {
        console.log("userBooking function failed:", error.message);
        res.json({ success: false, message: error.message });
    }
}

// 5. list OwnerBookings to see the details 
export const getOwnerBookings = async (req, res)=>{
    try {
        if(req.user.role !== 'owner'){
            return res.json({ success: false, message: "you're not owner" });
        }
       // const bookings = await Booking.find({owner: req.user._id}).populate("car user").select("-user.password").sort({ createdAt: -1 }); 
        const bookings = await Booking.find({ owner: req.user._id }).populate([{ path: "car" },{ path: "user", select: "-password" }]).sort({ createdAt: -1 });
         res.json({ success: true, bookings });
    } catch (error) {
        console.log("userBooking function failed:", error.message);
        res.json({ success: false, message: error.message });
    }
}

// 6. change the booking status
export const changeBookingStatus = async (req, res)=>{
    try {
        const {_id} = req.user;
        const {bookingId, status} = req.body;
        const bookings = await Booking.findById(bookingId)
        if(bookings.owner.toString() !== _id.toString()){
            return res.json({ success: false, message: "you're not a owner"}); 
        } 
        const validStatuses = ["pending", "confirmed", "canceled"];
        if (!validStatuses.includes(status)) {
            return res.json({ success: false, message: "Invalid status value" });
        }
        bookings.status = status;
        await bookings.save();
        res.json({ success: true, message: "status changed successfully" });
    } catch (error) {
        console.log("changeBookingStatus function failed:", error.message);
        res.json({ success: false, message: error.message });
    }
}
