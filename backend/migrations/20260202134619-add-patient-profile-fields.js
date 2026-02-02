'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('Patients', 'occupation', {
      type: Sequelize.STRING,
      allowNull: true
    });

    await queryInterface.addColumn('Patients', 'emergencyPhone', {
      type: Sequelize.STRING,
      allowNull: true
    });

    await queryInterface.addColumn('Patients', 'height', {
      type: Sequelize.FLOAT,
      allowNull: true
    });

    await queryInterface.addColumn('Patients', 'weight', {
      type: Sequelize.FLOAT,
      allowNull: true
    });

    await queryInterface.addColumn('Patients', 'allergies', {
      type: Sequelize.TEXT,
      allowNull: true
    });

    await queryInterface.addColumn('Patients', 'currentMedications', {
      type: Sequelize.TEXT,
      allowNull: true
    });

    await queryInterface.addColumn('Patients', 'familyHistory', {
      type: Sequelize.TEXT,
      allowNull: true
    });

    await queryInterface.addColumn('Patients', 'pastMedicalHistory', {
      type: Sequelize.TEXT,
      allowNull: true
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('Patients', 'occupation');
    await queryInterface.removeColumn('Patients', 'emergencyPhone');
    await queryInterface.removeColumn('Patients', 'height');
    await queryInterface.removeColumn('Patients', 'weight');
    await queryInterface.removeColumn('Patients', 'allergies');
    await queryInterface.removeColumn('Patients', 'currentMedications');
    await queryInterface.removeColumn('Patients', 'familyHistory');
    await queryInterface.removeColumn('Patients', 'pastMedicalHistory');
  }
};
