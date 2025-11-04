import dotenv from "dotenv";

dotenv.config();

const ENV: any = {
  PORT: process.env.PORT || 3000,
  DATABASE_URL: process.env.DATABASE_URL,
  NODE_ENV: process.env.NODE_ENV,
};

export default ENV;
