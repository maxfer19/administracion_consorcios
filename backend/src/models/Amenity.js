const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Amenity = sequelize.define('Amenity', {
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
  name: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  type: {
    type: DataTypes.ENUM('pool', 'gym', 'bbq', 'party_room', 'coworking', 'laundry', 'other'),
    allowNull: false,
    defaultValue: 'other'
  },
  capacity: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  requires_reservation: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  reservation_rules: {
    type: DataTypes.JSONB,
    defaultValue: {
      maxHoursPerReservation: 4,
      maxReservationsPerMonth: 2,
      advanceBookingDays: 30,
      cancellationHours: 24,
      requiresDeposit: false,
      depositAmount: 0
    }
  },
  available_hours: {
    type: DataTypes.JSONB,
    defaultValue: {
      monday: { start: '09:00', end: '22:00' },
      tuesday: { start: '09:00', end: '22:00' },
      wednesday: { start: '09:00', end: '22:00' },
      thursday: { start: '09:00', end: '22:00' },
      friday: { start: '09:00', end: '22:00' },
      saturday: { start: '09:00', end: '22:00' },
      sunday: { start: '09:00', end: '22:00' }
    }
  },
  price_per_hour: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00
  },
  allowed_user_types: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: ['owner', 'tenant']
  },
  images: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: []
  },
  is_active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'amenities',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['building_id'] },
    { fields: ['type'] },
    { fields: ['is_active'] }
  ]
});

module.exports = Amenity;
