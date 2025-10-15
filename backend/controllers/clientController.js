const Server = require('../models/server');
const Update = require('../models/update');
const Upgrade = require('../models/upgrade');
const Client = require('../models/client');
const parseClientReport =require('../utils/parseClientReport')
const fs = require("fs");
const crypto = require('crypto');
const chardet =require('chardet');
const iconv =require('iconv-lite');

function readFileWithEncoding(filePath) {
  // Detect encoding
  const detected = chardet.detectFileSync(filePath);
  console.log('Detected encoding:', detected);

  // Read raw bytes
  const buffer = fs.readFileSync(filePath);

  // Decode correctly
  const content = iconv.decode(buffer, detected || 'utf-8');

  // Optional cleanup
  const cleaned = content
    .replace(/\uFEFF/g, '')   // remove BOM
    .replace(/\u00A0/g, ' ')  // replace non-breaking spaces
    .replace(/\r/g, '\n');    // normalize newlines

  return cleaned;
}

exports.uploadClient = async (req, res) => {
   try {
    const filePath = req.file.path;
    const buffer = fs.readFileSync(filePath);
    const content = buffer.toString('utf16le');

    const { computerName, operatingSystem, processor, ram, drives } = parseClientReport(content);

    // Example file name: service-desknumber-01.txt
    const nameParts = req.file.originalname.replace(".txt", "").split("-");
    const serviceName = nameParts[0];
    const deskNumber = nameParts[1];

    const newClient = {
      id: crypto.randomUUID(),
      computerName,
      deskNumber,
      serviceName,
      location: null,
      status: "pending",
      server_id: null,
      ipAddress: null,
      operatingSystem,
      processor,
      ramTotalMB: ram,
      diskTotalGB: drives,
      lastUpdate: null,
    };

    await Client.create(newClient);

    fs.unlinkSync(filePath); // cleanup
    res.json({ client: newClient });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ error: "Error processing file" });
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
      vm_ip_address,
      vm_username,
      vm_password,
      av_ip_address,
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
      vm_ip_address,
      vm_username,
      vm_password,
      av_ip_address,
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
    const {
      scheduled_date,
      virus_date,
      ips_date,
      sonar_date,
      description,
      server_ids
    } = req.body;

    // Create one update per server_id
    const updates = await Promise.all(
      server_ids.map(server_id =>
        Update.create({
          server_id,
          date_update: scheduled_date,
          virus_updated: virus_date,
          ips_updated: ips_date,
          sonar_updated: sonar_date,
          description: description
        })
      )
    );

    // Flatten and return the inserted rows
    const inserted = updates.flat(); // each Update.create returns an array

    res.status(201).json(inserted);
  } catch (error) {
    console.error('Error creating updates:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.createUpgrade = async (req, res) => {
  try {
    const {
      created_at,
      version,
      server_ids
    } = req.body;

    // Create one update per server_id
    const upgrades = await Promise.all(
      server_ids.map(server_id =>
        Upgrade.create({
          server_id,
          created_at: created_at,
          version: version
        })
      )
    );

    // Flatten and return the inserted rows
    const inserted = upgrades.flat(); // each Update.create returns an array

    res.status(201).json(inserted);
  } catch (error) {
    console.error('Error creating updates:', error);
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
