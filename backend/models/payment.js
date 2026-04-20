'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Payment extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Payment.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
    }
  }
  Payment.init({
    userId: { type: DataTypes.INTEGER, allowNull: false },
    amount: DataTypes.DECIMAL,
    type: DataTypes.STRING,
    date: DataTypes.DATEONLY,
    description: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Payment',
  });
  return Payment;
};
