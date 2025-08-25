
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import connectDB from './src/config/db.js';
import authRoutes from './src/routes/auth.js';
import storeRoutes from './src/routes/stores.js';
import productRoutes from './src/routes/products.js';
import orderRoutes from './src/routes/orders.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

app.get('/', (req,res)=>{
  res.json({ ok: true, name: 'Esell API', version: '0.1.0' });
});

app.use('/api/auth', authRoutes);
app.use('/api/stores', storeRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

const PORT = process.env.PORT || 4000;
connectDB().then(()=>{
  app.listen(PORT, ()=>{
    console.log(`Esell backend running on http://localhost:${PORT}`);
  });
}).catch(err=>{
  console.error('Failed to connect DB', err);
  process.exit(1);
});
