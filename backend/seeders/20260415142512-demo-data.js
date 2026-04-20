'use strict';
const bcrypt = require('bcryptjs');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const hashedPassword = await bcrypt.hash('Password123!', 10);
    
    // Create Admin
    await queryInterface.bulkInsert('Users', [{
      name: 'Administrador Pensión',
      email: 'admin@pension.com',
      password: hashedPassword,
      role: 'admin',
      balance: 0,
      createdAt: new Date(),
      updatedAt: new Date()
    }], {});

    // Create some initial menus
    await queryInterface.bulkInsert('Menus', [
      {
        title: 'Pollo al Horno con Arroz',
        description: 'Delicioso pollo asado con especias, servido con arroz blanco y ensalada fresca.',
        price: 15.00,
        image_url: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&q=80&w=800',
        is_available: true,
        category: 'Almuerzo',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Sopa de Verduras',
        description: 'Sopa nutritiva con verduras de temporada y fideos delgados.',
        price: 8.00,
        image_url: 'https://images.unsplash.com/photo-1547592110-8034e3f2b901?auto=format&fit=crop&q=80&w=800',
        is_available: true,
        category: 'Sopas',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Lasaña de Carne',
        description: 'Capas de pasta rellenas de carne molida, salsa boloñesa y mucho queso fundido.',
        price: 18.00,
        image_url: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=800',
        is_available: true,
        category: 'Cena',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Users', null, {});
    await queryInterface.bulkDelete('Menus', null, {});
  }
};
