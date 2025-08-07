exports.up = function(knex) {
  return knex.schema.createTable('updates', function(table) {
    table.increments('id').primary();
    table.string('server_id').unsigned().references('id').inTable('servers').onDelete('CASCADE');
    table.date('date_update').notNullable();
    table.date('ips_updated').nullable();
    table.date('virus_updated').nullable();
    table.date('sonar_updated').nullable();
    table.text('description').nullable();
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('updates');
};
