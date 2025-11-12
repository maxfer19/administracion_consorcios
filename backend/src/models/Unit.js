const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Unit = sequelize.define('Unit', {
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
  unit_number: {
    type: DataTypes.STRING(10),
    allowNull: false
  },
  floor: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  apartment: {
    type: DataTypes.STRING(10),
    allowNull: true
  },
  owner_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    },
    onUpdate: 'CASCADE',
    onDelete: 'SET NULL'
  },
  tenant_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    },
    onUpdate: 'CASCADE',
    onDelete: 'SET NULL'
  },
  percentage: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: false,
    defaultValue: 0.00,
    validate: {
      min: 0,
      max: 100
    }
  },
  unit_type: {
    type: DataTypes.ENUM('apartment', 'garage', 'storage', 'commercial', 'office'),
    allowNull: false,
    defaultValue: 'apartment'
  },
  square_meters: {
    type: DataTypes.DECIMAL(8, 2),
    allowNull: true,
    validate: {
      min: 0
    }
  },
  // Rental information
  is_rented: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  rental_start_date: {
    type: DataTypes.DATE,
    allowNull: true
  },
  rental_end_date: {
    type: DataTypes.DATE,
    allowNull: true
  },
  rental_contract_file: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  // Status
  is_active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  // Additional information
  bedrooms: {
    type: DataTypes.INTEGER,
    allowNull: true,
    validate: {
      min: 0
    }
  },
  bathrooms: {
    type: DataTypes.INTEGER,
    allowNull: true,
    validate: {
      min: 0
    }
  },
  has_balcony: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  // Special characteristics
  characteristics: {
    type: DataTypes.JSONB,
    defaultValue: {}
  },
  // Notes
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'units',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['building_id'] },
    { fields: ['owner_id'] },
    { fields: ['tenant_id'] },
    { fields: ['unit_type'] },
    { fields: ['is_active'] },
    { unique: true, fields: ['building_id', 'unit_number'] }
  ]
});

// Instance Methods
Unit.prototype.getFullIdentifier = function() {
  if (this.floor && this.apartment) {
    return `${this.floor}° ${this.apartment}`;
  }
  return this.unit_number;
};

Unit.prototype.isOccupied = function() {
  return this.owner_id !== null || this.tenant_id !== null;
};

module.exports = Unit;
