/* eslint-disable @typescript-eslint/no-var-requires */
const { error } = require('console');
const configEnv = require('./../config/config.env');

module.exports = {
  async up(queryInterface) {
    const t = await queryInterface.sequelize.transaction();
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    try {
      await queryInterface.bulkInsert(
        'users',
        [
          {
            username: configEnv.EMAIL_SEED,
          },
        ],
        {
          returning: true,
          transaction: t,
        },
      );

      await t.commit();
    } catch (err) {
      error(err);
      await t.rollback();
    }
  },

  async down(queryInterface) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    await Promise.all([queryInterface.bulkDelete('users', null, {})]);
  },
};
