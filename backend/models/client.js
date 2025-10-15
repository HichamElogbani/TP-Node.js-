const db = require('../db/knex');

const Client = {
  async create(data) {
    return await db('clients').insert(data).returning('*');
  }
}


module.exports = Client;