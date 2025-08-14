import exprees from "express"
import { protect  } from "../middleware/auth.js";
import { addCar, changeRoleToOwner, deletecar, getDashboardData, getOwnerCars, toggleCarAvailability, updateUserImage } from "../contollers/ownerController.js"
import uploads from "../middleware/multer.js";

const ownerRoutes = exprees.Router();

ownerRoutes.post('/change-role', protect, changeRoleToOwner)
//wnerRoutes.post("/change-role", protect, changeRoleToOwner);

ownerRoutes.post('/add-car', uploads.single('image'), protect, addCar)
ownerRoutes.get('/cars', protect, getOwnerCars)
ownerRoutes.post('/toggle-car', protect, toggleCarAvailability)
ownerRoutes.post('/deletecar-car', protect, deletecar)
//ownerRoutes.post('/deletecar-car', protect, deletecar)
ownerRoutes.get('/dashboard', protect, getDashboardData)
ownerRoutes.post('/update-image', uploads.single('image'), protect, updateUserImage)
export default ownerRoutes
