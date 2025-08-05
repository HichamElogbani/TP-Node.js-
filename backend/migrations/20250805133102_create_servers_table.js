/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
  // create enum type for status first
  await knex.raw(`CREATE TYPE server_status AS ENUM ('online', 'offline', 'maintenance')`);
  
  return knex.schema.createTable('servers', function(table) {
    table.string('id').primary();
    table.string('name').notNullable();
    table.string('ram');
    table.string('disk');
    table.string('processor');
    table.string('os');
    table.specificType('status', 'server_status').notNullable();
    table.timestamp('last_update');
    table.string('vm_username');
    table.string('vm_password');
    table.string('av_username');
    table.string('av_password');
  });
};

exports.down = async function(knex) {
  await knex.schema.dropTable('servers');
  return knex.raw('DROP TYPE server_status');
};
