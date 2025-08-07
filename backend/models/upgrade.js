const knex = require('knex');
const config = require('../knexfile'); // adjust path if needed
const environment = process.env.NODE_ENV || 'development';
const db = knex(config[environment]);

const Upgrade = {
  async create(data) {
    return await db('upgrades').insert(data).returning('*');
  },

  async  getServersWithLatestUpgrades() {
    return await db
      .select(
        's.id as server_id',
        's.name as server_name',
        'u.version',
        'u.created_at',
        db.raw(`
          CASE 
            WHEN u.version = '14.3' THEN 'Last Version'
            ELSE 'Old Version'
          END as status
        `)
      )
      .from('servers as s')
      .leftJoin(
        db('upgrades')
          .select(
            '*',
            db.raw('ROW_NUMBER() OVER (PARTITION BY server_id ORDER BY created_at DESC) as row_num')
          )
          .as('u'),
        's.id',
        'u.server_id'
      )
      .where('u.row_num', 1);
  }
};

module.exports = Upgrade;
