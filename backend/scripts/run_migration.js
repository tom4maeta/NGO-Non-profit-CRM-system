const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });

async function run() {
  const sqlFile = path.resolve(__dirname, '..', 'db', 'create_events.sql');
  if (!fs.existsSync(sqlFile)) {
    console.error('Migration file not found:', sqlFile);
    process.exit(1);
  }

  const sql = fs.readFileSync(sqlFile, 'utf8');

  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || undefined,
    multipleStatements: true,
  });

  try {
    if (!process.env.DB_NAME) {
      console.log('No DB_NAME set — skipping database creation');
    }

    console.log('Applying migration SQL...');
    await conn.query(sql);
    console.log('Migration applied successfully.');
    await conn.end();
    process.exit(0);
  } catch (err) {
    console.error('Migration failed:', err.message || err);
    await conn.end();
    process.exit(1);
  }
}

run();
