const express = require('express');
const todoRoutes = require('./routes/todoroutes');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/api', todoRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});