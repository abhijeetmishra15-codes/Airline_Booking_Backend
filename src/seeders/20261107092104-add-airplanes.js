'use strict';
const {Op} = require('sequelize')

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */
   await queryInterface.bulkInsert('Airplanes' , [
    {
      modelNumber : 'airBus123',
      capacity  : 100,
      createdAt : new Date(),
      updatedAt : new Date()
    },
    {

      modelNumber : 'airBus124',
      capacity : 200,
      createdAt : new Date(),
      updatedAt : new Date()
    },
    {
      modelNumber : 'airBus125',
      capacity : 300,
      createdAt : new Date(),
      updatedAt : new Date()
    }
   ])
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */

    await queryInterface.bulkDelete('Airplanes' , {[Op.or] : [{modelNumber : 'boing777'} ,]})
  }
};
