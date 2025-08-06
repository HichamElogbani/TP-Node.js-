exports.up = function(knex) {
  return knex.schema.createTable('updates', function(table) {
    table.increments('id').primary();
    table.string('server_id').unsigned().references('id').inTable('servers').onDelete('CASCADE');
    table.date('date_update').notNullable();
    table.boolean('ips_updated').defaultTo(false);
    table.boolean('virus_updated').defaultTo(false);
    table.boolean('sonar_updated').defaultTo(false);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('updates');
};
