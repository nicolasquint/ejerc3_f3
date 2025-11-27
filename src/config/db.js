import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const dbName = process.env.MONGODB_DBNAME || 'empresa';

let client;
let db;

export const connectDB = async () => {
  if (db) return db;

  try {
    client = new MongoClient(uri);
    await client.connect();

    db = client.db(dbName);
    console.log(`Conectado a MongoDB: ${uri} DB: ${dbName}`);

    return db;
  } catch (error) {
    console.error('Error conectando a MongoDB:', error.message);
    throw error;
  }
};

export const getDB = () => {
  if (!db) throw new Error('DB no inicializada');
  return db;
};
