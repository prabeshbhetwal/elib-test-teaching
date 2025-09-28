import mongoose from "mongoose";
import { config } from "./config";

const connectDB = async () => {
  try {
    console.log("Attempting to connect to database...");
    
    // Create a promise that resolves when the connection is established
    const connectionPromise = new Promise((resolve, reject) => {
      mongoose.connection.once('connected', () => {
        console.log("Connected to database successfully.");
        resolve(true);
      });

      mongoose.connection.once('error', (error) => {
        console.log("Error connecting to database.", error);
        reject(error);
      });
    });

    // Start the connection
    await mongoose.connect(config.databaseUrl as string);
    
    // Wait for the connection to be established
    await connectionPromise;
    
  } catch (error) {
    console.error("Failed to connect to database.", error);
    process.exit(1);
  }

  // Set up ongoing connection monitoring
  mongoose.connection.on('disconnected', () => {
    console.log("Database disconnected.");
  });
}

export default connectDB;