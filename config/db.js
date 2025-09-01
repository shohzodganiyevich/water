const config = require("config");
const { Pool } = require("pg");

const pool = new Pool({
  user: config.get("db.username"),
  host: config.get("db.host"),
  password: config.get("db.password"),
  port: config.get("db.port"),
  database: config.get("db.name"),
});

module.exports = pool;
