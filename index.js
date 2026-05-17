import app from './src/app.js';
import { config } from './src/config/config.js';
import pool from './src/infrastructure/database.js';

const startServer = async () => {
  try {
    await pool.query('SELECT NOW()');
    
    // สร้าง table (สำหรับตัวอย่างเริ่มต้น)
    const fs = await import('fs');
    const path = await import('path');
    const { fileURLToPath } = await import('url');
    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const initSql = fs.readFileSync(path.join(__dirname, 'migrations/001_init.up.sql'), 'utf8');
    await pool.query(initSql);

    console.log('Database connected and initialized successfully');

    app.listen(config.port, () => {
      console.log(`Server is running on port ${config.port} in ${config.nodeEnv} mode`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
