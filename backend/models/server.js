const db = require('../db/knex');

const Server = {
  async create(data) {
    console.log(data)
    return await db('servers').insert(data).returning('*');
  },

  async findById(id) {
    return await db('servers').where({ id }).first();
  },

  async getAll() {
    return await db('servers').select('*');
  },

  async getByStatus(status) {
    return await db('servers').where({ status });
  },

  async updateById(id, data) {
    return await db('servers').where({ id }).update(data).returning('*');
  },

  async deleteById(id) {
    return await db('servers').where({ id }).del();
  },
};

module.exports = Server;
