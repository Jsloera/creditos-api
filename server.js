const express = require('express');
const clientes = require('./clientes.json');

const app = express();
const PORT = 3000;

app.get('/creditos', (req, res) => {
  const activos = clientes.filter(c => c.activo);
  res.json(activos);
});

app.get('/creditos/:importe', (req, res) => {
  const importe = parseFloat(req.params.importe);
  const resultado = clientes.filter(c => c.activo && c.credito > importe);
  res.json(resultado);
});

app.get('/creditos-cliente/:id', (req, res) => {
  const cliente = clientes.filter(c => c.id === req.params.id);
  if (cliente.length === 0) return res.status(404).json({ error: 'Cliente no encontrado' });
  res.json(cliente);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});