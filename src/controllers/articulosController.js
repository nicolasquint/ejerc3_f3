import { getAllArticulos, createArticulo } from '../models/articulosModel.js';

export const obtenerArticulos = async (req, res) => {
  try {
    const data = await getAllArticulos();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Error obteniendo artículos' });
  }
};

export const crearArticulo = async (req, res) => {
  try {
    const { nombre, precio, stock } = req.body;

    if (!nombre || precio === undefined || stock === undefined)
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });

    const nuevo = await createArticulo({
      nombre,
      precio: Number(precio),
      stock: Number(stock)
    });

    res.status(201).json(nuevo);
  } catch (error) {
    res.status(500).json({ error: 'Error creando artículo' });
  }
};
