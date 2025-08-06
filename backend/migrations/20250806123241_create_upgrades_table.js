exports.up = function(knex) {
  return knex.schema.createTable('upgrades', function(table) {
    table.increments('id').primary();
    table.string('server_id').unsigned().references('id').inTable('servers').onDelete('CASCADE');
    table.string('version').notNullable();
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('upgrades');
};
