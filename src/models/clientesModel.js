import { getDB } from '../config/db.js';

const COLLECTION = 'clientes';

export const getAllClientes = async () => {
  const db = getDB();
  return await db.collection(COLLECTION).find({}).toArray();
};

export const createCliente = async (cliente) => {
  const db = getDB();
  const result = await db.collection(COLLECTION).insertOne(cliente);
  return { _id: result.insertedId, ...cliente };
};
