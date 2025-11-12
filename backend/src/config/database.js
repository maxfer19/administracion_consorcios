const { Sequelize } = require('sequelize');
const logger = require('./logger');

// Database configuration
const sequelize = new Sequelize(
  process.env.DB_NAME || 'komunidad_db',
  process.env.DB_USER || 'komunidad_user',
  process.env.DB_PASSWORD || 'komunidad_pass_2024',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    dialect: process.env.DB_DIALECT || 'postgres',
    logging: process.env.DB_LOGGING === 'true' ? (msg) => logger.debug(msg) : false,
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000
    },
    define: {
      timestamps: true,
      underscored: true,
      freezeTableName: true
    },
    timezone: process.env.TZ || 'America/Argentina/Buenos_Aires'
  }
);

module.exports = { sequelize };
