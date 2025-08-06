const db = require('./db');

const Licence = {
  async create(data) {
    return await db('licences').insert(data).returning('*');
  },

  async  getServersWithLatestLicences() {
    return await db
      .select(
        's.id as server_id',
        's.name as server_name',
        's.ip as server_ip',
        'l.nb_posts',
        'l.expired_date',
      )
      .from('servers as s')
      .leftJoin(
        db('licences')
          .select(
            '*',
            db.raw('ROW_NUMBER() OVER (PARTITION BY server_id) as row_num')
          )
          .as('l'),
        's.id',
        'l.server_id'
      )
      .where('u.row_num', 1);
  }
};

module.exports = Licence;
