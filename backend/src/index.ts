import express, { Request, Response } from 'express';
import ENV from "./config/env.config";
import prisma from './config/db.config';

const app = express();
app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.send('Hello!');
});


// API Routes here

const port: number = ENV.PORT || 3000;
prisma.$connect().then(() => {
    console.log('✅ Connected to PostgreSQL with Prisma');
    app.listen(port, () => console.log(`🚀 Server running on port ${port}`));
}).catch((err: any) => {
    console.error('❌ Failed to connect to PostgreSQL:', err);
});;