const bcrypt = require('bcrypt');

exports.seed = async function(knex) {
  // Clear existing users (optional)
  await knex('users').del();

  // Hash password
  const hashedPassword = await bcrypt.hash('admin123', 10);

  // Insert admin user
  await knex('users').insert({
    first_name: 'Admin',
    last_name: 'User',
    username: 'admin',
    password: hashedPassword,
    role: 'admin',
  });
};
