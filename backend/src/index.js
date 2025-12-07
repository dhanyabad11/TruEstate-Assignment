import express from 'express';
import cors from 'cors';
import salesRoutes from './routes/salesRoutes.js';
import { initializeData } from './utils/dataLoader.js';

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

initializeData();

app.use('/api', salesRoutes);

app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'Server is running' });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
