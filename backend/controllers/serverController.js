const Server = require('../models/server');
const Update = require('../models/update');
const Upgrade = require('../models/upgrade');
const Licence = require('../models/licence');

exports.createServer = async (req, res) => {
  try {
    const {
      id, // optional: generate manually or let frontend/backend provide it
      name,
      ram,
      disk,
      processor,
      os,
      status,
      last_update,
      vm_username,
      vm_password,
      av_username,
      av_password,
    } = req.body;

    const newServer = {
      id: id || Date.now().toString(), // fallback ID if needed
      name,
      ram,
      disk,
      processor,
      os,
      status, 
      last_update: new Date(),
      vm_username,
      vm_password,
      av_username,
      av_password,
      
    };


    const [created] = await Server.create(newServer);
    res.status(201).json(created);
  } catch (err) {
    console.error('Error creating server:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getServers = async (req, res) => {
  try {
    const servers = await Server.getAll();
    res.status(200).json(servers);
  } catch (error) {
    console.error('Error fetching servers:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.deleteServer = async (req, res) => {
  try {
    const server_id = await Server.deleteById(req.params.id);
    res.status(200).json({ message: `The server ${req.params.id} was deleted successfully!` });
  } catch (error) {
    console.error('Error fetching servers:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.updateServer = async (req, res) => {
  try {
    const {
      name,
      ram,
      disk,
      processor,
      os,
      status,
      last_update,
      vm_username,
      vm_password,
      av_username,
      av_password,
    } = req.body;

    const updatedServer = {
      name,
      ram,
      disk,
      processor,
      os,
      status, 
      last_update: new Date(),
      vm_username,
      vm_password,
      av_username,
      av_password,
      
    };


    const [updated] = await Server.updateById(req.params.id, updatedServer);
    res.status(200).json(updated);
  } catch (err) {
    console.error('Error creating server:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.createUpdate = async (req, res) => {
  try {
    const { server_id, date_update, ips_updated, virus_updated, sonar_updated } = req.body;
    const update = await Update.create({
      server_id,
      date_update,
      ips_updated,
      virus_updated,
      sonar_updated
    });
    res.status(201).json(update[0]);
  } catch (error) {
    console.error('Error creating update:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.createUpgrade = async (req, res) => {
  try {
    const { server_id, version } = req.body;
    const upgrade = await Upgrade.create({ server_id, version });
    res.status(201).json(upgrade[0]);
  } catch (error) {
    console.error('Error creating upgrade:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.createLicence = async (req, res) => {
  try {
    const { server_id, nb_posts, expired_date } = req.body;
    const licence = await Licence.create({ server_id, nb_posts, expired_date });
    res.status(201).json(licence[0]);
  } catch (error) {
    console.error('Error creating licence:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getUpdates = async (req, res) => {
  try {
    const updates = await Update.getServersWithLatestUpdates();
    res.status(200).json(updates);
  } catch (error) {
    console.error('Error geting updates:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getUpgrades = async (req, res) => {
  try {
    const upgrades = await Upgrade.getServersWithLatestUpgrades();
    res.status(200).json(upgrades);
  } catch (error) {
    console.error('Error geting upgrades:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getLicences = async (req, res) => {
  try {
    const licences = await Licence.getServersWithLatestLicences();
    res.status(200).json(licences);
  } catch (error) {
    console.error('Error geting licences:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
