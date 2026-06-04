const pool = require('./db');

async function test() {
    try {
        const result = await pool.query('SELECT * FROM todos');
        console.log('Success! Data:', result.rows);
    } catch (error) {
        console.log('Failed:', error.message);
    }
}

// ← YOU NEED THIS LINE to actually run the function!
test();