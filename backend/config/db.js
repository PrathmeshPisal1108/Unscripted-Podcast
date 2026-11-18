import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const connStr = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/unscripted_db';
    console.log(`[Database] Attempting connection to MongoDB at: ${connStr.replace(/\/\/.*@/, '//***:***@')}`);

    const conn = await mongoose.connect(connStr, {
      serverSelectionTimeoutMS: 5000,
    });

    console.log(`[Database] MongoDB Connected successfully: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (error) {
    console.error(`[Database Error] Could not connect to MongoDB: ${error.message}`);
    console.log('[Database Info] Backend will remain active to serve API requests and retry connections.');
    return null;
  }
};

export default connectDB;
