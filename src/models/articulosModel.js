import { getDB } from '../config/db.js';

const COLLECTION = 'articulos';

export const getAllArticulos = async () => {
  const db = getDB();
  return await db.collection(COLLECTION).find({}).toArray();
};

export const createArticulo = async (articulo) => {
  const db = getDB();
  const result = await db.collection(COLLECTION).insertOne(articulo);
  return { _id: result.insertedId, ...articulo };
};
