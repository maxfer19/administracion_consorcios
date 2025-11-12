const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Communication = sequelize.define('Communication', {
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
    }
  },
  type: {
    type: DataTypes.ENUM('announcement', 'message', 'voting', 'assembly', 'emergency'),
    allowNull: false,
    defaultValue: 'announcement'
  },
  title: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  priority: {
    type: DataTypes.ENUM('low', 'normal', 'high', 'urgent'),
    defaultValue: 'normal'
  },
  recipients_type: {
    type: DataTypes.ENUM('all', 'owners', 'tenants', 'specific'),
    defaultValue: 'all'
  },
  recipients_ids: {
    type: DataTypes.ARRAY(DataTypes.INTEGER),
    defaultValue: []
  },
  attachments: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: []
  },
  // For voting
  voting_options: {
    type: DataTypes.JSONB,
    allowNull: true
  },
  voting_deadline: {
    type: DataTypes.DATE,
    allowNull: true
  },
  voting_results: {
    type: DataTypes.JSONB,
    allowNull: true
  },
  // Scheduling
  scheduled_for: {
    type: DataTypes.DATE,
    allowNull: true
  },
  sent_at: {
    type: DataTypes.DATE,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('draft', 'scheduled', 'sent', 'cancelled'),
    defaultValue: 'draft'
  },
  read_by: {
    type: DataTypes.ARRAY(DataTypes.INTEGER),
    defaultValue: []
  },
  created_by: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  }
}, {
  tableName: 'communications',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['building_id'] },
    { fields: ['type'] },
    { fields: ['status'] },
    { fields: ['created_by'] }
  ]
});

module.exports = Communication;
