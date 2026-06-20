const app = require('./app');
const pool = require('./config/db');
const { port } = require('./config/env');

pool.query('SELECT 1')
  .then(() => {
    console.log('Database connection successful');


    app.listen(port, () => {
        console.log(`Server running on port ${port}`);
      });
    })
    .catch((err) => {
      console.error('Database connection failed:', err.message);
    });