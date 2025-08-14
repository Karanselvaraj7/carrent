import mongoose from "mongoose";

const connectDB = async () => {
  try {
    mongoose.connection.on("connected", () => {
      console.log("✅ Database connected");
    });

    mongoose.connection.on("error", (err) => {
      console.error("❌ Database connection error:", err);
    });

    await mongoose.connect(`${process.env.MONGODB_URI}/CarRental`, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

  } catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1); // Stop the server if DB fails
  }
};

export default connectDB;
