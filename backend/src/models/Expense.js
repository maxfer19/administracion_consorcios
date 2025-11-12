const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Expense = sequelize.define('Expense', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  building_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'buildings',
      key: 'id'
    },
    onUpdate: 'CASCADE',
    onDelete: 'RESTRICT'
  },
  period: {
    type: DataTypes.DATE,
    allowNull: false,
    comment: 'YYYY-MM-01 format for the expense period'
  },
  total_amount: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    defaultValue: 0.00,
    validate: {
      min: 0
    }
  },
  due_date: {
    type: DataTypes.DATE,
    allowNull: false
  },
  second_due_date: {
    type: DataTypes.DATE,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('draft', 'published', 'closed', 'cancelled'),
    allowNull: false,
    defaultValue: 'draft'
  },
  // Breakdown of expenses
  details: {
    type: DataTypes.JSONB,
    defaultValue: {
      ordinary: [], // [{description, amount, category}]
      extraordinary: [],
      services: [],
      salaries: [],
      maintenance: [],
      insurance: [],
      other: []
    }
  },
  // Summary totals
  ordinary_total: {
    type: DataTypes.DECIMAL(12, 2),
    defaultValue: 0.00
  },
  extraordinary_total: {
    type: DataTypes.DECIMAL(12, 2),
    defaultValue: 0.00
  },
  // Previous balance
  previous_balance: {
    type: DataTypes.DECIMAL(12, 2),
    defaultValue: 0.00
  },
  // Interest configuration
  late_payment_interest: {
    type: DataTypes.DECIMAL(5, 2),
    defaultValue: 2.50,
    comment: 'Monthly interest rate for late payments'
  },
  // Generated file
  pdf_file: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  // Metadata
  created_by: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    },
    onUpdate: 'CASCADE',
    onDelete: 'RESTRICT'
  },
  published_at: {
    type: DataTypes.DATE,
    allowNull: true
  },
  closed_at: {
    type: DataTypes.DATE,
    allowNull: true
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'expenses',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['building_id'] },
    { fields: ['period'] },
    { fields: ['status'] },
    { fields: ['due_date'] },
    { unique: true, fields: ['building_id', 'period'] }
  ]
});

// Instance Methods
Expense.prototype.isPastDue = function() {
  return this.status === 'published' && new Date() > new Date(this.due_date);
};

Expense.prototype.getPeriodFormatted = function() {
  const date = new Date(this.period);
  const months = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];
  return `${months[date.getMonth()]} ${date.getFullYear()}`;
};

module.exports = Expense;
