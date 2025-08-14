import User from "../models/user.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import Car from "../models/Car.js";

// Genarate JWT_token
 const genarateToken = (userID)=>{
    const payLoad = userID;
    return jwt.sign(payLoad, process.env.JWT_SECRET)
 }
// Register user
// import User from "../models/user.js";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";

const generateToken = (id) => {
  return jwt.sign(id, process.env.JWT_SECRET, { expiresIn: "7d" });
};

export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password || password.length < 8) {
      return res.status(400).json({ success: false, message: "Fill all fields (min 8 characters password)" });
    }

    // Check existing user
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const user = await User.create({ name, email, password: hashedPassword });

    // Generate token
    const token = generateToken(user._id.toString());

    // Send response
    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
      token,
    });
  } catch (error) {
    console.error("Register Error:", error.message);
    return res.status(500).json({ success: false, message: "Server error: " + error.message });
  }
};


export const loginUser = async (req, res)=> {
    try {
        const {email ,password} = req.body
        if (!email || !password){
            return res.json({success : false, message: "Fill the all fields"})
        }
        const findUser = await User.findOne({email})
        const isMatch = await bcrypt.compare(password, findUser.password);

        if (!findUser){
            return res.json({success : false, message: "User not found"})
        }
        if (!isMatch){
            return res.json({success : false, message: "incorrect password"})
        }
        const token = genarateToken(findUser._id.toString())
        res.json({success: true,token})
    } catch (error) {
        console.log(error.message)
        res.json({success: false,message:error.message})
    }
}
// get userdata using token
export const getUserData = async (req, res) => {
  try {
    res.json({ success: true, user: req.user });
  } catch (error) {
    console.log("getUserData error:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


// get all cars for front-end
export const getCarDetails = async (req, res) => {
  try {
    const cars = await Car.find({ isAvailable: true }); 
    res.json({ success: true, cars });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};
