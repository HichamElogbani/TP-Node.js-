/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('update_history', function(table) {
    table.increments("id").primary();
    table
      .uuid("client_id")
      .references("id")
      .inTable("clients")
      .onDelete("CASCADE");
    table.timestamp("date").notNullable().defaultTo(knex.fn.now());
    table.string("status").notNullable(); // e.g., success, failed
    table.text("details").nullable();
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('update_history');
};
