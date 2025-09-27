import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';

dotenv.config();

const mongoConfig = {
  serverUrl: process.env.MONGODB_URI || 'mongodb://localhost:27017/',
  database: 'vacation_rental_db'
};

let _connection = undefined;
let _db = undefined;

const dbConnection = async () => {
  if (!_connection) {
    try {
      _connection = await MongoClient.connect(mongoConfig.serverUrl, {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
      });
      _db = _connection.db(mongoConfig.database);
      console.log('✅ Connected to MongoDB successfully');
    } catch (error) {
      console.error('❌ MongoDB connection error:', error);
      console.log('⚠️  Running in demo mode without database');
      console.log('💡 To use a real database:');
      console.log('   1. Install MongoDB: brew install mongodb-community');
      console.log('   2. Start MongoDB: brew services start mongodb-community');
      console.log('   3. Or use MongoDB Atlas cloud database');
      
      // Return a mock database object for demo purposes
      _db = {
        collection: (name) => ({
          find: () => ({ toArray: () => Promise.resolve([]) }),
          findOne: () => Promise.resolve(null),
          insertOne: () => Promise.resolve({ insertedId: 'demo-id' }),
          updateOne: () => Promise.resolve({ modifiedCount: 1 }),
          deleteOne: () => Promise.resolve({ deletedCount: 1 }),
        })
      };
    }
  }
  return _db;
};

const closeConnection = async () => {
  if (_connection) {
    await _connection.close();
    console.log('🔌 MongoDB connection closed');
  }
};

const getCollection = async (collectionName) => {
  const db = await dbConnection();
  return db.collection(collectionName);
};

export { dbConnection, closeConnection, getCollection, mongoConfig }; 