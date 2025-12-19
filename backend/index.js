const express = require('express');
const cors = require('cors'); 
const usuariosRoutes = require('./rutas/usuarios'); 
const productosRoutes = require('./rutas/productos'); // <-- Importamos las rutas de productos

const app = express();
const PORT = process.env.PORT || 5000; 

// Middlewares
app.use(cors()); 
app.use(express.json()); 

// Rutas de tu API
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/productos', productosRoutes); // <-- Ahora Express reconocerá /api/productos

// Ruta para el dashboard
app.get('/api/dashboard/stats', (req, res) => {
    const stats = {
        usuarios_totales: 1548,
        ingresos_totales: 25000.75,
        activos_hoy: 42
    };
    res.json(stats);
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor backend corriendo en http://localhost:${PORT}`);
});