const express = require('express');
const morgan = require('morgan');
const { logger } = require('./src/middlewares/app.middleware');
const productRoutes = require('./src/routes/product.routes');
const { PORT } = require('./src/config/serverConfig');

const app = express();

// Middlewares
app.use(morgan('combined'));
app.use(logger);
app.use(express.json());

// Routes
app.use('/products', productRoutes);

// Fallback route
app.use((req, res) => res.status(404).json({ message: "Route not found" }));

// Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
