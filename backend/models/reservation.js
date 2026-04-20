'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Reservation extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Reservation.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
      Reservation.belongsTo(models.Menu, { foreignKey: 'menuId', as: 'menu' });
    }
  }
  Reservation.init({
    userId: { type: DataTypes.INTEGER, allowNull: false },
    menuId: { type: DataTypes.INTEGER, allowNull: false },
    status: DataTypes.STRING,
    location: DataTypes.STRING,
    portion: DataTypes.STRING,
    date: DataTypes.DATEONLY
  }, {
    sequelize,
    modelName: 'Reservation',
  });
  return Reservation;
};
