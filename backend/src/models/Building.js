const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Building = sequelize.define('Building', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  cuit: {
    type: DataTypes.STRING(13),
    unique: true,
    allowNull: true,
    validate: {
      len: [11, 13]
    }
  },
  name: {
    type: DataTypes.STRING(200),
    allowNull: false,
    validate: {
      notEmpty: true
    }
  },
  address: {
    type: DataTypes.STRING(300),
    allowNull: false
  },
  city: {
    type: DataTypes.STRING(100),
    allowNull: false,
    defaultValue: 'Buenos Aires'
  },
  province: {
    type: DataTypes.STRING(100),
    allowNull: false,
    defaultValue: 'Buenos Aires'
  },
  postal_code: {
    type: DataTypes.STRING(10),
    allowNull: true
  },
  country: {
    type: DataTypes.STRING(100),
    allowNull: false,
    defaultValue: 'Argentina'
  },
  admin_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    },
    onUpdate: 'CASCADE',
    onDelete: 'RESTRICT'
  },
  total_units: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  building_type: {
    type: DataTypes.ENUM('residential', 'commercial', 'mixed'),
    allowNull: false,
    defaultValue: 'residential'
  },
  total_floors: {
    type: DataTypes.INTEGER,
    allowNull: true,
    validate: {
      min: 0
    }
  },
  has_elevator: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  construction_year: {
    type: DataTypes.INTEGER,
    allowNull: true,
    validate: {
      min: 1800,
      max: new Date().getFullYear() + 2
    }
  },
  // Insurance information
  insurance_company: {
    type: DataTypes.STRING(200),
    allowNull: true
  },
  insurance_policy_number: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  insurance_expiry_date: {
    type: DataTypes.DATE,
    allowNull: true
  },
  // Bank information
  bank_name: {
    type: DataTypes.STRING(200),
    allowNull: true
  },
  bank_account_number: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  bank_cbu: {
    type: DataTypes.STRING(22),
    allowNull: true
  },
  // Configuration
  config: {
    type: DataTypes.JSONB,
    defaultValue: {
      expenseDueDay: 10,
      latePaymentInterest: 2.5,
      enableAmenities: true,
      enableVoting: true,
      requireAdminApprovalForNewUsers: true,
      autoGenerateExpenses: false
    }
  },
  // Contact information
  phone: {
    type: DataTypes.STRING(20),
    allowNull: true
  },
  emergency_phone: {
    type: DataTypes.STRING(20),
    allowNull: true
  },
  website: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  is_active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'buildings',
  timestamps: true,
  underscored: true,
  indexes: [
    { fields: ['admin_id'] },
    { fields: ['building_type'] },
    { fields: ['is_active'] }
  ]
});

// Instance Methods
Building.prototype.getFullAddress = function() {
  return `${this.address}, ${this.city}, ${this.province}, ${this.country}`;
};

module.exports = Building;
