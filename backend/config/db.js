import mongoose from 'mongoose';
import dns from 'dns';

// Ensure reliable DNS resolution for MongoDB Atlas SRV connection strings on Windows networks
try {
  dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);
} catch (e) {
  // Ignore if custom DNS cannot be set
}

const connectDB = async () => {
  try {
    const connStr = process.env.MONGODB_URI || 'mongodb+srv://user1:user1@cluster0.rfehctx.mongodb.net/unscripted_db';
    console.log(`[Database] Connecting to MongoDB: ${connStr.replace(/\/\/.*@/, '//***:***@')}`);

    const conn = await mongoose.connect(connStr, {
      serverSelectionTimeoutMS: 8000,
    });

    console.log(`✅ [Database] MongoDB Connected successfully!`);
    console.log(`📡 [Database] Host: ${conn.connection.host}`);
    console.log(`📂 [Database] Name: ${conn.connection.name}`);
    return conn;
  } catch (error) {
    console.error(`❌ [Database Error] Could not connect to MongoDB: ${error.message}`);
    console.log('[Database Info] Backend will remain active to serve API requests and retry connections.');
    return null;
  }
};

export default connectDB;
