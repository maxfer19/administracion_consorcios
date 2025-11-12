const { sequelize } = require('../config/database');

// Import all models
const User = require('./User');
const Building = require('./Building');
const Unit = require('./Unit');
const Expense = require('./Expense');
const ExpenseDetail = require('./ExpenseDetail');
const Payment = require('./Payment');
const Communication = require('./Communication');
const Document = require('./Document');
const Amenity = require('./Amenity');
const AmenityReservation = require('./AmenityReservation');
const WorkOrder = require('./WorkOrder');
const BuildingProvider = require('./BuildingProvider');
const AuditLog = require('./AuditLog');

// Define associations

// User associations
User.hasMany(Building, { foreignKey: 'admin_id', as: 'managedBuildings' });
User.hasMany(Unit, { foreignKey: 'owner_id', as: 'ownedUnits' });
User.hasMany(Unit, { foreignKey: 'tenant_id', as: 'rentedUnits' });
User.hasMany(Payment, { foreignKey: 'user_id', as: 'payments' });
User.hasMany(Communication, { foreignKey: 'created_by', as: 'createdCommunications' });
User.hasMany(Document, { foreignKey: 'uploaded_by', as: 'uploadedDocuments' });
User.hasMany(AmenityReservation, { foreignKey: 'user_id', as: 'amenityReservations' });
User.hasMany(WorkOrder, { foreignKey: 'created_by', as: 'createdWorkOrders' });
User.hasMany(WorkOrder, { foreignKey: 'provider_id', as: 'assignedWorkOrders' });
User.hasMany(AuditLog, { foreignKey: 'user_id', as: 'auditLogs' });

// Building associations
Building.belongsTo(User, { foreignKey: 'admin_id', as: 'administrator' });
Building.hasMany(Unit, { foreignKey: 'building_id', as: 'units' });
Building.hasMany(Expense, { foreignKey: 'building_id', as: 'expenses' });
Building.hasMany(Communication, { foreignKey: 'building_id', as: 'communications' });
Building.hasMany(Document, { foreignKey: 'building_id', as: 'documents' });
Building.hasMany(Amenity, { foreignKey: 'building_id', as: 'amenities' });
Building.hasMany(WorkOrder, { foreignKey: 'building_id', as: 'workOrders' });
Building.hasMany(AuditLog, { foreignKey: 'building_id', as: 'auditLogs' });

// Building-Provider many-to-many
Building.belongsToMany(User, {
  through: BuildingProvider,
  foreignKey: 'building_id',
  otherKey: 'provider_id',
  as: 'providers'
});
User.belongsToMany(Building, {
  through: BuildingProvider,
  foreignKey: 'provider_id',
  otherKey: 'building_id',
  as: 'assignedBuildings'
});

// Unit associations
Unit.belongsTo(Building, { foreignKey: 'building_id', as: 'building' });
Unit.belongsTo(User, { foreignKey: 'owner_id', as: 'owner' });
Unit.belongsTo(User, { foreignKey: 'tenant_id', as: 'tenant' });
Unit.hasMany(ExpenseDetail, { foreignKey: 'unit_id', as: 'expenseDetails' });
Unit.hasMany(Payment, { foreignKey: 'unit_id', as: 'payments' });
Unit.hasMany(AmenityReservation, { foreignKey: 'unit_id', as: 'amenityReservations' });

// Expense associations
Expense.belongsTo(Building, { foreignKey: 'building_id', as: 'building' });
Expense.belongsTo(User, { foreignKey: 'created_by', as: 'creator' });
Expense.hasMany(ExpenseDetail, { foreignKey: 'expense_id', as: 'details' });
Expense.hasMany(Payment, { foreignKey: 'expense_id', as: 'payments' });

// ExpenseDetail associations
ExpenseDetail.belongsTo(Expense, { foreignKey: 'expense_id', as: 'expense' });
ExpenseDetail.belongsTo(Unit, { foreignKey: 'unit_id', as: 'unit' });

// Payment associations
Payment.belongsTo(Expense, { foreignKey: 'expense_id', as: 'expense' });
Payment.belongsTo(Unit, { foreignKey: 'unit_id', as: 'unit' });
Payment.belongsTo(User, { foreignKey: 'user_id', as: 'payer' });
Payment.belongsTo(User, { foreignKey: 'created_by', as: 'creator' });

// Communication associations
Communication.belongsTo(Building, { foreignKey: 'building_id', as: 'building' });
Communication.belongsTo(User, { foreignKey: 'created_by', as: 'creator' });

// Document associations
Document.belongsTo(Building, { foreignKey: 'building_id', as: 'building' });
Document.belongsTo(User, { foreignKey: 'uploaded_by', as: 'uploader' });
Document.belongsTo(Document, { foreignKey: 'parent_document_id', as: 'parentDocument' });
Document.hasMany(Document, { foreignKey: 'parent_document_id', as: 'versions' });

// Amenity associations
Amenity.belongsTo(Building, { foreignKey: 'building_id', as: 'building' });
Amenity.hasMany(AmenityReservation, { foreignKey: 'amenity_id', as: 'reservations' });

// AmenityReservation associations
AmenityReservation.belongsTo(Amenity, { foreignKey: 'amenity_id', as: 'amenity' });
AmenityReservation.belongsTo(Unit, { foreignKey: 'unit_id', as: 'unit' });
AmenityReservation.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
AmenityReservation.belongsTo(User, { foreignKey: 'confirmed_by', as: 'confirmer' });

// WorkOrder associations
WorkOrder.belongsTo(Building, { foreignKey: 'building_id', as: 'building' });
WorkOrder.belongsTo(User, { foreignKey: 'provider_id', as: 'provider' });
WorkOrder.belongsTo(User, { foreignKey: 'created_by', as: 'creator' });

// BuildingProvider associations
BuildingProvider.belongsTo(Building, { foreignKey: 'building_id', as: 'building' });
BuildingProvider.belongsTo(User, { foreignKey: 'provider_id', as: 'provider' });
BuildingProvider.belongsTo(User, { foreignKey: 'assigned_by', as: 'assignedBy' });

// AuditLog associations
AuditLog.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
AuditLog.belongsTo(Building, { foreignKey: 'building_id', as: 'building' });

// Export all models and sequelize instance
module.exports = {
  sequelize,
  User,
  Building,
  Unit,
  Expense,
  ExpenseDetail,
  Payment,
  Communication,
  Document,
  Amenity,
  AmenityReservation,
  WorkOrder,
  BuildingProvider,
  AuditLog
};
