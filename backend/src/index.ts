import express, { ErrorRequestHandler, NextFunction, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import hpp from 'hpp';
import errorHandler from './middleware/error-handler';
import weatherRoutes from './routes/weather.routes';
import ENV from "./config/env.config";
import prisma from './config/db.config';

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(hpp())

app.disable('x-powered-by');

app.get('/', (req: Request, res: Response) => {
  res.send('Hello!');
});


// API Routes 
app.use('/weather', weatherRoutes);

// Global error handler
app.use(errorHandler);


const port: number = ENV.PORT || 3000;
prisma.$connect().then(() => {
    console.log('✅ Connected to PostgreSQL with Prisma');
    app.listen(port, () => console.log(`🚀 Server running on port ${port}`));

}).catch((err: any) => {
    console.error('❌ Failed to connect to PostgreSQL:', err);
});;