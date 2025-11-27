import { getAllClientes, createCliente } from '../models/clientesModel.js';


export const obtenerClientes = async (req, res) => {
  try {
    const data = await getAllClientes();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Error obteniendo clientes' });
  }
};

export const crearCliente = async (req, res) => {
  try {
    const { nombre, apellido, edad, dni } = req.body;

    if (!nombre || !apellido || !edad || !dni)
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });

    const nuevo = await createCliente({
      nombre,
      apellido,
      edad: Number(edad),
      dni
    });

    res.status(201).json(nuevo);
  } catch (error) {
    res.status(500).json({ error: 'Error creando cliente' });
  }
};
