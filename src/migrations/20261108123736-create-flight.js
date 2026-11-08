'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const airportIndexes = await queryInterface.showIndex('Airports');
    const hasAirportCodeIndex = airportIndexes.some(index =>
      index.fields.some(field => field.attribute === 'code' || field.name === 'code')
    );

    if (!hasAirportCodeIndex) {
      await queryInterface.addIndex('Airports', ['code'], {
        name: 'airports_code_unique',
        unique: true
      });
    }

    await queryInterface.createTable('Flights', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      flightNumber: {
        type: Sequelize.STRING,
        allowNull : false
      },
      airplaneId: {
        type: Sequelize.INTEGER,
        allowNull : false,
        references:{
          model : 'Airplanes',
          key : 'id'
        },
        onDelete : 'CASCADE',
      },
      departureAirportId: {
        type: Sequelize.STRING,
        allowNull : false,
        references:{
          model : 'Airports',
          key : 'code'
        },
        onDelete : 'CASCADE',
      },
      arrivalAirportId: {
        type: Sequelize.STRING,
        allowNull : false,
        references:{
          model : 'Airports',
          key : 'code'
        },
        onDelete : 'CASCADE',
      },
      arrivalTime: {
        type: Sequelize.DATE,
        allowNull : false
      },
      departureTime: {
        type: Sequelize.DATE,
        allowNull : false
      },
      price: {
        type: Sequelize.INTEGER,
        allowNull : false
      },
      boardingGate: {
        type: Sequelize.STRING
      },
      totalSeats: {
        type: Sequelize.INTEGER,
        allowNull : false
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Flights');
  }
};