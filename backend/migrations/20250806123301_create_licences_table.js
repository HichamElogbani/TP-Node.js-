exports.up = function(knex) {
  return knex.schema.createTable('licences', function(table) {
    table.increments('id').primary();
    table.string('server_id').unsigned().references('id').inTable('servers').onDelete('CASCADE');
    table.integer('nb_posts').notNullable();
    table.date('expired_date').notNullable();
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('licences');
};
