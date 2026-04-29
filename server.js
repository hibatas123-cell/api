const express = require('express');
const app = express();

// 1 Route accueil:
app.get('/', (req, res) => {
  res.send('Bienvenue dans notre API ');
});  


// 2 Route users:
app.get('/users', (req, res) => {
  res.json([
    { id: 1, name: 'hiba' },
    { id: 2, name: 'salma' }
  ]);
});

// 3 Route products:
app.get('/products', (req, res) => {
  res.json([
    { id: 1, name: 'Laptop' },
    { id: 2, name: 'Phone' }
  ]);
});

// 4 Route health:
app.get('/health', (req, res) => {
  res.json({ status: 'API is running ' });
});

// 5 lancer serveur:
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});