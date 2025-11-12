const jwt = require('jsonwebtoken');
const { UnauthorizedError, ForbiddenError } = require('./errorHandler');
const { User } = require('../models');
const logger = require('../config/logger');

/**
 * Verify JWT Token
 */
const verifyToken = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedError('No token provided');
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Get user from database
    const user = await User.findByPk(decoded.id, {
      attributes: { exclude: ['password_hash'] }
    });

    if (!user || !user.is_active) {
      throw new UnauthorizedError('Invalid token or user inactive');
    }

    // Attach user to request
    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      next(new UnauthorizedError('Invalid token'));
    } else if (error.name === 'TokenExpiredError') {
      next(new UnauthorizedError('Token expired'));
    } else {
      next(error);
    }
  }
};

/**
 * Check if user has required role
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new UnauthorizedError('Authentication required'));
    }

    if (!roles.includes(req.user.role)) {
      logger.warn(`Unauthorized access attempt by user ${req.user.id} with role ${req.user.role}`);
      return next(new ForbiddenError('Insufficient permissions'));
    }

    next();
  };
};

/**
 * Check if user belongs to the building
 */
const checkBuildingAccess = async (req, res, next) => {
  try {
    const buildingId = req.params.buildingId || req.body.buildingId || req.query.buildingId;

    if (!buildingId) {
      return next(new Error('Building ID required'));
    }

    const user = req.user;

    // SuperAdmin has access to all buildings
    if (user.role === 'superadmin') {
      return next();
    }

    // Admin - check if building belongs to them
    if (user.role === 'admin') {
      const { Building } = require('../models');
      const building = await Building.findOne({
        where: { id: buildingId, admin_id: user.id }
      });

      if (!building) {
        return next(new ForbiddenError('Access denied to this building'));
      }
      return next();
    }

    // Owner/Tenant - check if they have a unit in this building
    if (user.role === 'owner' || user.role === 'tenant') {
      const { Unit } = require('../models');
      const unitField = user.role === 'owner' ? 'owner_id' : 'tenant_id';

      const unit = await Unit.findOne({
        where: {
          building_id: buildingId,
          [unitField]: user.id
        }
      });

      if (!unit) {
        return next(new ForbiddenError('Access denied to this building'));
      }
      return next();
    }

    // Provider - check if assigned to building
    if (user.role === 'provider') {
      const { BuildingProvider } = require('../models');
      const assignment = await BuildingProvider.findOne({
        where: {
          building_id: buildingId,
          provider_id: user.id
        }
      });

      if (!assignment) {
        return next(new ForbiddenError('Access denied to this building'));
      }
      return next();
    }

    next(new ForbiddenError('Access denied'));
  } catch (error) {
    next(error);
  }
};

/**
 * Optional authentication - doesn't fail if no token
 */
const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next();
    }

    const token = authHeader.substring(7);
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findByPk(decoded.id, {
      attributes: { exclude: ['password_hash'] }
    });

    if (user && user.is_active) {
      req.user = user;
    }

    next();
  } catch (error) {
    // Don't fail, just continue without user
    next();
  }
};

module.exports = {
  verifyToken,
  authorize,
  checkBuildingAccess,
  optionalAuth
};
