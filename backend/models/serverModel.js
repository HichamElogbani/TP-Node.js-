const pool = require("../db");

const createServer = async ({
  name, ram, disk, processor, os,
  vmUsername, vmPassword, avUsername, avPassword
}) => {
  const result = await pool.query(
    `INSERT INTO servers 
    (name, ram, disk, processor, os, vm_username, vm_password, av_username, av_password)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
    RETURNING *`,
    [name, ram, disk, processor, os, vmUsername, vmPassword, avUsername, avPassword]
  );
  return result.rows[0];
};

module.exports = {
  createServer
};
