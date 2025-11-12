const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const ExpenseDetail = sequelize.define('ExpenseDetail', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  expense_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'expenses',
      key: 'id'
    }
  },
  unit_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'units',
      key: 'id'
    }
  },
  ordinary_amount: {
    type: DataTypes.DECIMAL(12, 2),
    defaultValue: 0.00
  },
  extraordinary_amount: {
    type: DataTypes.DECIMAL(12, 2),
    defaultValue: 0.00
  },
  previous_balance: {
    type: DataTypes.DECIMAL(12, 2),
    defaultValue: 0.00
  },
  interests: {
    type: DataTypes.DECIMAL(12, 2),
    defaultValue: 0.00
  },
  total_amount: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    defaultValue: 0.00
  },
  paid_amount: {
    type: DataTypes.DECIMAL(12, 2),
    defaultValue: 0.00
  },
  balance: {
    type: DataTypes.DECIMAL(12, 2),
    defaultValue: 0.00
  },
  payment_status: {
    type: DataTypes.ENUM('unpaid', 'partial', 'paid', 'overdue'),
    defaultValue: 'unpaid'
  },
  pdf_file: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  sent_at: {
    type: DataTypes.DATE,
    allowNull: true
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'expense_details',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['expense_id'] },
    { fields: ['unit_id'] },
    { fields: ['payment_status'] },
    { unique: true, fields: ['expense_id', 'unit_id'] }
  ]
});

module.exports = ExpenseDetail;
