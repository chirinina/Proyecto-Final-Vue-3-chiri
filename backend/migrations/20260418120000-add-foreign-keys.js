'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Indexes (recommended for FK performance and required by MySQL/InnoDB)
    await queryInterface.addIndex('Reservations', ['userId'], {
      name: 'idx_reservations_userId',
    });
    await queryInterface.addIndex('Reservations', ['menuId'], {
      name: 'idx_reservations_menuId',
    });
    await queryInterface.addIndex('Payments', ['userId'], {
      name: 'idx_payments_userId',
    });

    // Foreign keys (entity relationships)
    await queryInterface.addConstraint('Reservations', {
      fields: ['userId'],
      type: 'foreign key',
      name: 'fk_reservations_user',
      references: { table: 'Users', field: 'id' },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    });

    await queryInterface.addConstraint('Reservations', {
      fields: ['menuId'],
      type: 'foreign key',
      name: 'fk_reservations_menu',
      references: { table: 'Menus', field: 'id' },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    });

    await queryInterface.addConstraint('Payments', {
      fields: ['userId'],
      type: 'foreign key',
      name: 'fk_payments_user',
      references: { table: 'Users', field: 'id' },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeConstraint('Reservations', 'fk_reservations_user');
    await queryInterface.removeConstraint('Reservations', 'fk_reservations_menu');
    await queryInterface.removeConstraint('Payments', 'fk_payments_user');

    await queryInterface.removeIndex('Reservations', 'idx_reservations_userId');
    await queryInterface.removeIndex('Reservations', 'idx_reservations_menuId');
    await queryInterface.removeIndex('Payments', 'idx_payments_userId');
  },
};

