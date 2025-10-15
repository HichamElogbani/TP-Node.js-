/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('clients', function(table) {
        table.uuid("id").primary();
        table.string("computerName").notNullable();
        table.string("deskNumber").notNullable();
        table.string("serviceName").notNullable();
        table.string("location").nullable();
        table.string("server_id").nullable();
        table.string("ipAddress").nullable();
        table.string("operatingSystem").nullable();
        table.string("cpu").nullable();
        table.integer("processors").nullable();
        table.integer("ramTotalMB").nullable();
        table.integer("ramAvailableMB").nullable();
        table.decimal("diskTotalGB", 10, 2).nullable();
        table.decimal("diskFreeGB", 10, 2).nullable();
        table.string("status").notNullable().defaultTo("pending");
        table.timestamp("lastUpdate").nullable();
        table.timestamps(true, true); // created_at and updated_at
    });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('clients');
};
