const db = require('../db/knex');

const User = {
  async create(data) {
    return await db('users').insert(data).returning('*');
  },

  async findById(id) {
    return await db('users').where({ id }).first();
  },

  async findByUsername(username) {
    return await db('users').where({ username }).first();
  },

  async getAll() {
    return await db('users').select('*');
  },

  async deleteById(id) {
    return await db('users').where({ id }).del();
  },
};

module.exports = User;
