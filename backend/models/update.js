const knex = require('knex');
const config = require('../knexfile'); // adjust path if needed
const environment = process.env.NODE_ENV || 'development';
const db = knex(config[environment]);

const Update = {
  async create(data) {
    return await db('updates').insert(data).returning('*');
  },

  async getServersWithLatestUpdates() {
    return await db
      .select(
        's.id as server_id',
        's.name as server_name',
        'u.date_update',
        'u.ips_updated',
        'u.virus_updated',
        'u.sonar_updated',
        'u.description',
        db.raw(`
        CASE 
          WHEN u.date_update < NOW() - INTERVAL '7 days' THEN 'outdated'
          ELSE 'updated'
        END as status
      `)
      )
      .from('servers as s')
      .leftJoin(
        db('updates')
          .select(
            '*',
            db.raw('ROW_NUMBER() OVER (PARTITION BY server_id ORDER BY date_update DESC) as row_num')
          )
          .as('u'),
        's.id',
        'u.server_id'
      )
      .where('u.row_num', 1);
  }

};

module.exports = Update;
