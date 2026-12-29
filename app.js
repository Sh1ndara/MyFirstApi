const express = require('express');
const app = express();
const PORT = 3005;

app.use(express.json());

const products = [];
let nextId = 1;

// create a product
app.post('/api/products', (req, res) => {
  const id = String(nextId++);
  const { name, price, description, size, color, quantity, brand, category, weight } = req.body;

  if (!name || !price) {
    return res.status(400).json({ error: 'Name and price are required' });
  }

  const newProduct = { id, name, price, description, size, color, quantity, brand, category, weight };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// get all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// get a product by ID
app.get('/api/products/:id', (req, res) => {
  const product = products.find((p) => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

// update a product
app.put('/api/products/:id', (req, res) => {
  const index = products.findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Product not found' });

  const { name, price, description, size, color, quantity, brand, category, weight } = req.body;
  products[index] = {
    ...products[index],
    ...(name !== undefined && { name }),
    ...(price !== undefined && { price }),
    ...(description !== undefined && { description }),
    ...(size !== undefined && { size }),
    ...(color !== undefined && { color }),
    ...(quantity !== undefined && { quantity }),
    ...(brand !== undefined && { brand }),
    ...(category !== undefined && { category }),
    ...(weight !== undefined && { weight }),
  };

  res.json(products[index]);
});

// delete a product
app.delete('/api/products/:id', (req, res) => {
  const index = products.findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Product not found' });

  products.splice(index, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});