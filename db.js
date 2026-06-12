const { Pool } = require("pg");

console.log("Connecting to database: diplom-ai");

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "diplom-ai",
    password: "1479",
    port: 5432,
});

module.exports = pool;