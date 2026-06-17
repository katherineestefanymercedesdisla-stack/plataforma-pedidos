const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Base de datos temporal en memoria para pruebas
let pedidos = [
  { id: 1024, cliente: "María Delgado", productos: "1x Combo Hamburguesa Doble", total: 450.00, estado: "Preparando" },
  { id: 1023, cliente: "Juan Pérez", productos: "2x Pizza Familiar Pepperoni", total: 1200.00, estado: "Entregado" }
];

// Ruta 1: Obtener todos los pedidos (Lo que vería el comercio en su panel)
app.get('/api/pedidos', (req, res) => {
  res.json(pedidos);
});

// Ruta 2: Crear un nuevo pedido (Lo que enviaría el cliente desde la App)
app.post('/api/pedidos', (req, res) => {
  const nuevoPedido = {
    id: pedidos.length + 1025,
    cliente: req.body.cliente,
    productos: req.body.productos,
    total: parseFloat(req.body.total),
    estado: "Recibido"
  };
  pedidos.unshift(nuevoPedido); 
  res.status(201).json({ mensaje: "¡Pedido creado con éxito!", pedido: nuevoPedido });
});

// Ruta 3: Actualizar el estado del pedido
app.put('/api/pedidos/:id', (req, res) => {
  const { id } = req.params;
  const { nuevoEstado } = req.body;
  const pedido = pedidos.find(p => p.id === parseInt(id));
  
  if (pedido) {
    pedido.estado = nuevoEstado;
    res.json({ mensaje: `Estado actualizado a: ${nuevoEstado}`, pedido });
  } else {
    res.status(404).json({ error: "Pedido no encontrado" });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor de pedidos corriendo en el puerto ${PORT}`);
});
