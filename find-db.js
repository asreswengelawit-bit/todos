const { Client } = require('pg');

async function testPort(port) {
    const client = new Client({
        user: 'postgres',
        host: 'localhost',
        database: 'postgres',
        password: '1234',
        port: port,
    });

    try {
        await client.connect();
        const res = await client.query('SELECT * FROM todos');
        console.log(`Port ${port}: SUCCESS! Found ${res.rows.length} todos`);
        await client.end();
    } catch (err) {
        console.log(`Port ${port}: FAILED - ${err.message}`);
    }
}

async function main() {
    console.log('Testing PostgreSQL ports...\n');
    await testPort(5432);
    await testPort(5433);
}

main();