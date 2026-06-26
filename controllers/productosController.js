import connection from "../database/conexion.js";

export const getProductos = async (req, res) => {
  try {
    const [rows] = await connection.query("SELECT * FROM productos");
    res.json(rows);
  } catch (error) {
    console.error("Error al obtener productos:", error);
    res.status(500).json({ error: "Producto no encontrado" });
  }
};

export const crearProducto = async (req, res) => {
  const { categoria, nombre, precio, descripcion, stock } = req.body;

  if (!categoria || ( categoria === "string" && !categoria())) {
    return res.status(400).json({ error: "La categoría no puede estar vacía" });
  }

  if (!nombre || ( nombre === "string" && !nombre())) {
    return res.status(400).json({ error: "El nombre no puede estar vacío" });
  }

  if (precio <= 0) {
    return res.status(400).json({ error: "El precio debe ser mayor a 0" });
  }

  if (stock <= 0) {
    return res.status(400).json({ error: "El stock debe ser mayor a 0" });
  }

  try {
    const [result] = await connection.execute(
      "INSERT INTO productos (categoria, nombre, precio, descripcion, stock) VALUES (?, ?, ?, ?, ?)",
      [categoria, nombre, precio, descripcion, stock]
    );

    res.status(201).json({
      id: result.insertId,
      categoria,
      nombre,
      precio,
      descripcion: descripcion,
      stock,
    });
  } catch (error) {
    console.error("Error al crear producto:", error);
    res.status(500).json({ error: "No se pudo crear el producto" });
  }
};

export const actualizarProducto = async (req, res) => {
  const { id } = req.params;
  const { categoria, nombre, precio, descripcion, stock } = req.body;

  if (!categoria || (categoria === "string" && !categoria())) {
    return res.status(400).json({ error: "La categoría no puede estar vacía" });
  }

  if (!nombre || ( nombre === "string" && !nombre())) {
    return res.status(400).json({ error: "El nombre no puede estar vacío" });
  }

  if (precio <= 0) {
    return res.status(400).json({ error: "El precio debe ser mayor a 0" });
  }

  if (stock <= 0) {
    return res.status(400).json({ error: "El stock debe ser mayor a 0" });
  }

  try {
    const [result] = await connection.execute(
      "UPDATE productos SET categoria = ?, nombre = ?, precio = ?, descripcion = ?, stock = ? WHERE id = ?",
      [categoria, nombre, precio, descripcion || null, stock, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.json({
      id: Number(id),
      categoria,
      nombre,
      precio,
      descripcion: descripcion || null,
      stock,
    });
  } catch (error) {
    console.error("Error al actualizar producto:", error);
    res.status(500).json({ error: "No se pudo actualizar el producto" });
  }
};

export const eliminarProducto = async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await connection.execute("DELETE FROM productos WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.json({ message: "Producto eliminado" });
  } catch (error) {
    console.error("Error al eliminar producto:", error);
    res.status(500).json({ error: "No se pudo eliminar el producto" });
  }
};
