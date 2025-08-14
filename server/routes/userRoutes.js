import exprees from "express"
import { getCarDetails, getUserData, loginUser, registerUser } from "../contollers/userController.js";
import { protect } from "../middleware/auth.js"

const userRoutes = exprees.Router();

userRoutes.post('/register', registerUser)
userRoutes.post('/login', loginUser)
userRoutes.get('/cars', getCarDetails)
userRoutes.get('/data', protect, getUserData)

export default userRoutes