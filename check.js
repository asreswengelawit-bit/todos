const pool = require('./db');

console.log('1. Starting test...');

async function test() {
  console.log('2. Inside test function...');
  try {
    console.log('3. Running query...');
    const result = await pool.query('SELECT NOW() as current_time');
    console.log('4. Query succeeded!');
    console.log('Current database time:', result.rows[0].current_time);
  } catch (error) {
    console.log('5. Error caught!');
    console.log('ERROR:', error.message);
    console.log('Full error:', error);
  }
  console.log('6. Test finished');
}

console.log('7. About to call test()...');
test();
console.log('8. Test() was called (async, so this runs immediately)');