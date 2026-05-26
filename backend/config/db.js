import mongoose from 'mongoose';

const connectDB = async () => {
  if (!process.env.MONGO_URI || process.env.MONGO_URI === 'your_mongodb_atlas_connection_string_here') {
    console.warn('⚠️ MongoDB Connection Skipped: Please provide a valid MONGO_URI in the .env file.');
    return;
  }
  
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected to ILMS Database Successfully!`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
