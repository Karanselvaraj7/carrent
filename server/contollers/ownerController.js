import imageKit from "../config/imageKid.js";
import User from "../models/user.js";
import Car from "../models/Car.js"; 
import fs from "fs";
import Booking from "../models/Booking.js";

// 1.API TO CHANGE ROLE
export const changeRoleToOwner = async (req, res) => {
  try {
    const { _id } = req.user;
    await User.findByIdAndUpdate(_id, { role: "owner" });
    res.json({ success: true, message: "Now you're the owner" });
  } catch (error) {
    console.log("changeRoleToOwner function failed:", error);
    res.json({ success: false, message: error.message });
  }
};


// 2.API TO LIST CAR
export const addCar = async (req, res) => {
  try {
    const { _id } = req.user;
    
    let carData = JSON.parse(req.body.carData);

    const imageFile = req.file;

    // 2.1 Read the file from local path
    const fileBuffer = fs.readFileSync(imageFile.path);

    // 2.2. Upload to imageKit
    const response = await imageKit.upload({
      file: fileBuffer,
      fileName: imageFile.originalname,
      folder: "/cars",
    });

    // 2.3 Optimize image using ImageKit transformation
    const optimizedImageUrl = imageKit.url({
      path: response.filePath,
      transformation: [
        { width: "1280" },
        { quality: "auto" },
        { format: "webp" },
      ],
    });

    // 2.4 Save to DB
    const image = optimizedImageUrl;
    const newCar = await Car.create({ ...carData, owner: _id, image });

    res.json({ success: true, message: "Car added", data: newCar });
  } catch (error) {
    console.log("addCar function failed:", error);
    res.json({ success: false, message: error.message });
  }
};
// 3. API LIST CARS
export const getOwnerCars = async (req, res)=>{
    try {
        const { _id } = req.user;
        const cars = await Car.find({owner: _id})
        res.json({ success: true, message: "OwnersList", cars });
    } catch (error) {
         console.log("getOwnerCars function failed:", error);
         res.json({ success: false, message: error.message });
    }
}

// 4. IS AVAILABLE
export const toggleCarAvailability = async (req, res)=>{
    try {
        const { _id } = req.user;
        const {carId} = req.body 
        const cars = await Car.findById(carId)
        // user kitta intha car irukkanu check panrathu
        if (cars.owner.toString() !== _id.toString()){
            return res.json({ success: false, message: "Unauthorized user ta car illa" });
        }
        cars.isAvailable = !cars.isAvailable
        await cars.save();
        res.json({ success: true, message: "CarAvailability toggele"  });
    } catch (error) {
        console.log("toggleCarAvailability function failed:", error);
        res.json({ success: false, message: error.message });
    }
}
// 5. API REMOVE CAR API
export const deletecar = async (req, res)=>{
    try {
        const { _id } = req.user;
        const {carId} = req.body 
        const cars = await Car.findById(carId)
        // user kitta intha car irukkanu check panrathu
        if (cars.owner.toString() !== _id.toString()){
            return res.json({ success: false, message: "onkitta car ila da" });
        }
        cars.owner = null
        cars.isAvailable = false
        await cars.save();
        res.json({ success: true, message: "Car removed"  });
    } catch (error) {
        console.log("deletecar function failed:", error);
        res.json({ success: false, message: error.message });
    }
}
 // 6. API GET DASHBOARD DATA 
 export const getDashboardData = async (req, res) => {
  try {
    const { _id, role } = req.user;

    if (role !== "owner") {
      return res.status(403).json({ success: false, message: "You are not an owner" });
    }

    // Run all DB queries in parallel for better performance
    const [cars, bookings, pendingBookings, completedBookings, canceledBookings] = await Promise.all([
      Car.find({ owner: _id }),
      Booking.find({ owner: _id }).populate("car").sort({ createdAt: -1 }),
      Booking.find({ owner: _id, status: "pending" }).populate("car").sort({ createdAt: -1 }),
      Booking.find({ owner: _id, status: "confirmed" }).populate("car").sort({ createdAt: -1 }),
      Booking.find({ owner: _id, status: "canceled" }).populate("car").sort({ createdAt: -1 })
    ]);

    // Calculate monthly revenue
    const monthlyRevenue = completedBookings.reduce((acc, booking) => acc + booking.price, 0);

    const dashboardData = {
      totalCars: cars.length,
      totalBooking: bookings.length,
      pendingBooking: pendingBookings.length,
      completedBooking: completedBookings.length,
      canceledBooking: canceledBookings.length,
      recentBooking: bookings.slice(0, 3),
      monthlyRevenue,
    };

    return res.json({ success: true, data: dashboardData });

  } catch (error) {
    console.error("getDashboardData function failed:", error.message);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};


//7. API UPDATE USER PROFILE
export const updateUserImage = async (req, res) => {
  try {
    const { _id } = req.user;
    const carData = req.body.carData ? JSON.parse(req.body.carData) : {};
    const imageFile = req.file;

    if (!imageFile) {
      return res.status(400).json({ success: false, message: "No image uploaded" });
    }

    // Read file
    const fileBuffer = fs.readFileSync(imageFile.path);

    // Upload to ImageKit
    const response = await imageKit.upload({
      file: fileBuffer,
      fileName: imageFile.originalname,
      folder: "/users",
    });

    // Optimize image URL
    const optimizedImageUrl = imageKit.url({
      path: response.filePath,
      transformation: [
        { width: "400" },
        { quality: "auto" },
        { format: "webp" },
      ],
    });

    // 🔹 Update in MongoDB
    await User.findByIdAndUpdate(
      _id,
      { profileImage: optimizedImageUrl, ...carData },
      { new: true }
    );

    res.json({
      success: true,
      message: "Profile image updated successfully",
      imageUrl: optimizedImageUrl,
    });

  } catch (error) {
    console.error("updateUserImage failed:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};



 