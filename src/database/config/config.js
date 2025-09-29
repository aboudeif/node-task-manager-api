const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../../../.env") });

module.exports = {
  username: process.env.DB_USERNAME || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "test_db",
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT) || 3306,
  dialect: (process.env.DB_CONNECTION) || "mysql",
  pool: {
    max: 20,
    min: 5,
    acquire: 60000,
    idle: 10000,
  },
  port: 3306,
  seederStorage: "sequelize",
};


