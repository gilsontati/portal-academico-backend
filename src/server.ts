import express from 'express';
import database from './config/database';
import cors from 'cors';

import path from 'path';

import logger from './middleware/logger';
import sessionConfig from './config/session';

import eventRoutes from './routes/event.routes';
import newsRoutes from './routes/news.routes';
import courseRoutes from './routes/course.routes';
import authRoutes from './routes/auth.routes';

const app = express();

// app.use(cors({
//     origin: '*'
// }))


app.use(cors({
    origin: [
        'http://localhost:5500',
        'http://127.0.0.1:5500'
    ],
    credentials: true
}));

app.use(express.json())

app.use('/uploads', express.static(path.resolve('uploads')));

// Configuração da sessão
app.use(sessionConfig);

app.use(logger)

// Rotas
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/courses', courseRoutes);

database();

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});