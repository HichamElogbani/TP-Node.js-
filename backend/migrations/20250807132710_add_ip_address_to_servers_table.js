exports.up = function(knex) {
  return knex.schema.table('servers', function(table) {
    table.string('vm_ip_address').nullable();
    table.string('av_ip_address').nullable();
  });
};

exports.down = function(knex) {
  return knex.schema.table('servers', function(table) {
    table.dropColumn('vm_ip_address');
    table.dropColumn('av_ip_address');
  });
};
