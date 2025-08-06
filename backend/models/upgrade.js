const db = require('./db');

const Upgrade = {
  async create(data) {
    return await db('upgrades').insert(data).returning('*');
  },

  async  getServersWithLatestUpgrades() {
    return await db
      .select(
        's.id as server_id',
        's.name as server_name',
        's.ip as server_ip',
        'u.version',
        'u.created_at',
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
