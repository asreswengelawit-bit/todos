const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'postgres',  // or 'todo_app'
  password: '1234',  // the password you set during PostgreSQL install
  port: 5432,  // or 5433 for your version 18
});

module.exports = pool;